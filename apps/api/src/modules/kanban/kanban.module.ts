import {
  Body,
  Controller,
  Delete,
  Get,
  Module,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import type {
  AiProviderName,
  KanbanTask,
  TaskActivity,
  TaskBreakdownResponse,
  TaskPriority,
  TaskStatus,
} from '@esgantall/types';
import { AiService } from '../ai-core/ai.service';
import { BoardsGateway } from './boards.gateway';

class CreateTaskDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  priority?: TaskPriority;

  @IsOptional()
  @IsNumber()
  estimatePoints?: number;

  @IsOptional()
  @IsString()
  assignee?: string;

  @IsOptional()
  @IsArray()
  tags?: string[];
}

class UpdateTaskDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  priority?: TaskPriority;

  @IsOptional()
  @IsNumber()
  estimatePoints?: number;
}

class BreakdownDto {
  @IsString()
  epicTitle!: string;

  @IsOptional()
  @IsString()
  context?: string;

  @IsOptional()
  @IsString()
  locale?: 'en' | 'vi';

  @IsOptional()
  @IsString()
  provider?: AiProviderName;
}

@ApiTags('kanban')
@Controller('boards/:boardId')
class KanbanController {
  private readonly tasks = new Map<string, KanbanTask[]>();
  private readonly activities = new Map<string, TaskActivity[]>();

  constructor(
    private readonly gateway: BoardsGateway,
    private readonly ai: AiService
  ) {}

  private ensureBoard(boardId: string): KanbanTask[] {
    if (!this.tasks.has(boardId)) {
      const now = new Date().toISOString();
      this.tasks.set(boardId, [
        {
          id: 'task-1',
          boardId,
          title: 'Dual-theme @esgantall/ui tokens',
          description: 'Light Mode default + Dark Tech mode with anti-FOUC ThemeScript.',
          status: 'done',
          priority: 'high',
          estimatePoints: 5,
          assignee: 'ESGAntall',
          tags: ['design-system', 'a11y'],
          order: 0,
          subtasks: [{ id: 's1', title: 'Audit WCAG contrast', done: true }],
          createdAt: now,
          updatedAt: now,
        },
        {
          id: 'task-2',
          boardId,
          title: 'MongoDB Atlas Vector Search pipeline',
          description: 'Add hybrid keyword fallback when Atlas vector index is absent.',
          status: 'in_progress',
          priority: 'urgent',
          estimatePoints: 8,
          assignee: 'ESGAntall',
          tags: ['rag', 'mongodb'],
          order: 1,
          subtasks: [],
          createdAt: now,
          updatedAt: now,
        },
        {
          id: 'task-3',
          boardId,
          title: 'Socket.IO multi-tab sync hardening',
          description: 'Optimistic updates with reconnect backoff handling.',
          status: 'review',
          priority: 'medium',
          estimatePoints: 3,
          assignee: 'Guest',
          tags: ['realtime', 'nestjs'],
          order: 2,
          subtasks: [],
          createdAt: now,
          updatedAt: now,
        },
      ]);
      this.activities.set(boardId, [
        {
          id: 'act-1',
          boardId,
          actor: 'ESGAntall',
          action: 'initialized workspace',
          taskTitle: 'Sprint Board',
          createdAt: now,
        },
      ]);
    }
    return this.tasks.get(boardId)!;
  }

  private pushActivity(boardId: string, actor: string, action: string, taskTitle: string) {
    const list = this.activities.get(boardId) ?? [];
    list.unshift({
      id: `act-${Date.now().toString(36)}`,
      boardId,
      actor,
      action,
      taskTitle,
      createdAt: new Date().toISOString(),
    });
    this.activities.set(boardId, list.slice(0, 30));
  }

  @Get('tasks')
  listTasks(@Param('boardId') boardId: string) {
    return {
      tasks: this.ensureBoard(boardId),
      activities: this.activities.get(boardId) ?? [],
    };
  }

  @Post('tasks')
  createTask(@Param('boardId') boardId: string, @Body() dto: CreateTaskDto): KanbanTask {
    const list = this.ensureBoard(boardId);
    const now = new Date().toISOString();
    const task: KanbanTask = {
      id: `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      boardId,
      title: dto.title,
      description: dto.description ?? '',
      status: dto.status ?? 'backlog',
      priority: dto.priority ?? 'medium',
      estimatePoints: dto.estimatePoints ?? 3,
      assignee: dto.assignee ?? 'Guest',
      tags: dto.tags ?? ['feature'],
      order: list.length,
      subtasks: [],
      createdAt: now,
      updatedAt: now,
    };
    list.unshift(task);
    this.pushActivity(boardId, task.assignee, 'created', task.title);
    this.gateway.emitTaskUpdate(boardId, 'task_created', task);
    return task;
  }

  @Patch('tasks/:taskId')
  updateTask(
    @Param('boardId') boardId: string,
    @Param('taskId') taskId: string,
    @Body() dto: UpdateTaskDto
  ): KanbanTask {
    const list = this.ensureBoard(boardId);
    const task = list.find((t) => t.id === taskId);
    if (!task) throw new NotFoundException('Task not found');
    Object.assign(task, dto, { updatedAt: new Date().toISOString() });
    this.pushActivity(boardId, 'Guest', 'updated', task.title);
    this.gateway.emitTaskUpdate(boardId, 'task_updated', task);
    return task;
  }

  @Delete('tasks/:taskId')
  deleteTask(@Param('boardId') boardId: string, @Param('taskId') taskId: string) {
    const list = this.ensureBoard(boardId);
    const idx = list.findIndex((t) => t.id === taskId);
    if (idx === -1) throw new NotFoundException('Task not found');
    const [removed] = list.splice(idx, 1);
    this.pushActivity(boardId, 'Guest', 'deleted', removed.title);
    this.gateway.emitTaskUpdate(boardId, 'task_deleted', { id: taskId });
    return { deleted: true, id: taskId };
  }

  @Post('ai-breakdown')
  async aiBreakdown(
    @Param('boardId') _boardId: string,
    @Body() dto: BreakdownDto
  ): Promise<TaskBreakdownResponse> {
    const locale = dto.locale ?? 'vi';
    const { provider, demoFallback } = this.ai.resolveProvider(dto.provider);

    const suggestions =
      locale === 'en'
        ? [
            {
              title: `Design API contract & DTOs for ${dto.epicTitle}`,
              description: 'Define shared interfaces in @esgantall/types and NestJS validators.',
              priority: 'high' as TaskPriority,
              estimatePoints: 3,
              tags: ['architecture', 'types'],
              riskNote: 'Low risk if shared DTO package is versioned first.',
            },
            {
              title: `Implement backend service & MongoDB Atlas schema`,
              description: 'Add TTL indexes, rate limiting, and unit tests for edge cases.',
              priority: 'urgent' as TaskPriority,
              estimatePoints: 5,
              tags: ['nestjs', 'mongodb'],
              riskNote: 'Verify Atlas M0 index memory footprint.',
            },
            {
              title: `Build dual-theme UI & EN/VI states`,
              description: 'Compose @esgantall/ui components with optimistic feedback.',
              priority: 'medium' as TaskPriority,
              estimatePoints: 5,
              tags: ['nextjs', 'i18n'],
              riskNote: 'Test Light default and Dark mode contrast.',
            },
          ]
        : [
            {
              title: `Thiết kế DTO & API contract cho ${dto.epicTitle}`,
              description: 'Định nghĩa interface dùng chung trong @esgantall/types và validator NestJS.',
              priority: 'high' as TaskPriority,
              estimatePoints: 3,
              tags: ['architecture', 'types'],
              riskNote: 'Rủi ro thấp khi chốt DTO trước khi code FE/BE.',
            },
            {
              title: `Xây dựng service NestJS & schema MongoDB Atlas`,
              description: 'Cấu hình TTL index, rate limit và viết unit test cho các case biên.',
              priority: 'urgent' as TaskPriority,
              estimatePoints: 5,
              tags: ['nestjs', 'mongodb'],
              riskNote: 'Theo dõi dung lượng index trên MongoDB Atlas M0.',
            },
            {
              title: `Hoàn thiện UI đa theme & song ngữ EN/VI`,
              description: 'Tái sử dụng @esgantall/ui kèm optimistic UI và thông báo Toast.',
              priority: 'medium' as TaskPriority,
              estimatePoints: 5,
              tags: ['nextjs', 'i18n'],
              riskNote: 'Kiểm tra độ tương phản trên cả Light mặc định và Dark mode.',
            },
          ];

    return {
      epicTitle: dto.epicTitle,
      provider: demoFallback ? 'mock' : provider,
      demoFallback,
      summary:
        locale === 'en'
          ? `AI decomposed "${dto.epicTitle}" into 3 actionable sprint tasks (13 story points).`
          : `AI đã phân rã "${dto.epicTitle}" thành 3 đầu việc rõ ràng (13 story points).`,
      suggestions,
    };
  }
}

@Module({
  providers: [BoardsGateway],
  controllers: [KanbanController],
})
export class KanbanModule {}
