
// let backendUrl = "http://192.168.0.169:8080/smartscorer/backend";
let backendUrl = "http://192.168.1.22:8080/smartscorer/backend";

// const webSocketUrl = "ws://192.168.0.169:8000";
const webSocketUrl = "ws://192.168.1.22:8000";

const routerPushUrl = 'http://192.168.0.179:3000';

import axios from "axios";

const api = axios.create({
  baseURL: backendUrl,
  withCredentials: true,
});

export default api;

export { backendUrl, routerPushUrl, webSocketUrl };

