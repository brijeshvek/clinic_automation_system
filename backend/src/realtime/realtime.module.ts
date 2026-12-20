import { Module } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/realtime',
})
export class RealtimeGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('joinClinicRoom')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { clinicId: string },
  ) {
    if (data?.clinicId) {
      client.join(`clinic:${data.clinicId}`);
    }
    return { joined: true, clinicId: data?.clinicId };
  }

  emitQueueUpdate(clinicId: string, payload: unknown) {
    this.server?.to(`clinic:${clinicId}`).emit('queue.updated', payload);
  }

  emitAppointmentUpdate(clinicId: string, payload: unknown) {
    this.server?.to(`clinic:${clinicId}`).emit('appointment.updated', payload);
  }
}

@Module({
  providers: [RealtimeGateway],
  exports: [RealtimeGateway],
})
export class RealtimeModule {}
