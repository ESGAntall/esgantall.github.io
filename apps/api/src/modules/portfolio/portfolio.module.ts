import { Body, Controller, Get, Module, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';
import type { ContactSubmissionResponse } from '@esgantall/types';
import { DatabaseService } from '../database/database.service';
import { ContactSubmissionSchema, getModel } from '../database/atlas.schemas';

class ContactDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  subject!: string;

  @IsString()
  message!: string;

  @IsOptional()
  @IsString()
  locale?: 'en' | 'vi';
}

@ApiTags('portfolio')
@Controller('portfolio')
class PortfolioController {
  constructor(private readonly db: DatabaseService) {}

  @Get('status')
  getStatus() {
    return {
      brand: 'ESGAntall',
      db: this.db.getStatus(),
      availableForProjects: true,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('contact')
  async submitContact(@Body() dto: ContactDto): Promise<ContactSubmissionResponse> {
    const id = `msg-${Date.now().toString(36)}`;
    const createdAt = new Date().toISOString();

    if (this.db.getStatus() === 'connected') {
      try {
        const model = getModel('ContactSubmission', ContactSubmissionSchema);
        await model.create({ id, ...dto });
      } catch {
        // Fallback response remains successful
      }
    }

    return {
      id,
      received: true,
      mode: this.db.getStatus() === 'connected' ? 'live' : 'demo',
      createdAt,
    };
  }
}

@Module({
  controllers: [PortfolioController],
})
export class PortfolioModule {}
