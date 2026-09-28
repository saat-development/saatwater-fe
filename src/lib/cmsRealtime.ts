import { io, type Socket } from 'socket.io-client';
import { rootBaseUrl } from '@/api/publicAxios';

let socket: Socket | null = null;

/**
 * Shared connection to the backend's `/realtime` Socket.IO namespace, used
 * to receive live pushes (e.g. `cms:updated`) when the admin edits content.
 * Created lazily and reused across the app so there is only one connection
 * per browser tab.
 */
export function getRealtimeSocket(): Socket {
  if (socket) {
    return socket;
  }

  socket = io(`${rootBaseUrl ?? ''}/realtime`, {
    autoConnect: false,
    transports: ['websocket'],
  });

  return socket;
}
