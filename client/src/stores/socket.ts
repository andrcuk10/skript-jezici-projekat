// import { defineStore } from "pinia"
import { io } from "socket.io-client"

export const socket = io("http://localhost:3000", {
  autoConnect: false,
});

// export const useSocketStore = defineStore('socket', () => {
//     const socket = ref(io('http://localhost:3000'))
//     const isConnected = ref(false)

//     function bindEvents() {
//         socket.value.on("connect", () => {
//             isConnected.value = true;
//         });

//         socket.value.on("disconnect", () => {
//             isConnected.value = false;
//         });
//     }

//     function connect() {
//         socket.value.connect()
//     }

//     return {
//         socket,
//         isConnected,
//         bindEvents,
//         connect
//     }
// })