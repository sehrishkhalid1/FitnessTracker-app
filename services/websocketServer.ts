import WebSocket, { WebSocketServer } from 'ws';
import userController from '../controllers/user';

const startWebSocketServer = (port: number): void => {
  const wss: WebSocketServer = new WebSocket.Server({ port });

  wss.on('connection', (ws: WebSocket) => {
    console.log('WebSocket client connected');

    ws.on('message', (message: WebSocket.Data) => {
      userController.handleMessage(message);
    });

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  wss.on('listening', () => {
    console.log(`WebSocket server is listening on port ${port}`);
  });
};

export default startWebSocketServer;
