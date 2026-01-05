import { Server } from "socket.io"
import http from "http"

export const initSocket = (server: http.Server) => {
    const io = new Server(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST', 'PATCH', 'DELETE']
      }
    });

    io.on("connection", (socket) => {
        socket.on("join-product", (productId: number) => {
          socket.join(`product:${productId}`)
          console.log('a user is connected')
        });

        socket.on("disconnect", () => {
          console.log("socket disconnected", socket.id)
        });
    });

  return io;
}