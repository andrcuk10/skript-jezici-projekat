import { io } from 'socket.io-client'

// Connects to the same origin the app is served from:
// - production: the Express server serves both the app and Socket.IO
// - development: Vite proxies /socket.io to the Express server (see vite.config.ts)
export const socket = io({
  autoConnect: false,
})
