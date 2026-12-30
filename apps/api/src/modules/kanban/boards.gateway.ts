import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import type { KanbanTask } from '@esgantall/types';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/ws/boards',
})
export class BoardsGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage('join_board')
  handleJoin(@MessageBody() boardId: string, @ConnectedSocket() client: Socket) {
    client.join(boardId);
    return { joined: boardId };
  }

  emitTaskUpdate(boardId: string, event: 'task_created' | 'task_updated' | 'task_deleted', payload: KanbanTask | { id: string }) {
    if (this.server) {
      this.server.to(boardId).emit(event, payload);
    }
  }
}
