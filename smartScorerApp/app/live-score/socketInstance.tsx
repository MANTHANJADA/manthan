// src/socket/socketInstance.js
let socket = null;

export const setSocket = (ws) => {
  socket = ws;
};

export const getSocket = () => socket;
