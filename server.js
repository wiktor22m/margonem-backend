import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: process.env.PORT || 8080 });
const users = new Map();

wss.on("connection", (ws) => {
  ws.on("message", (msg) => {
    const data = JSON.parse(msg);

    if (data.type === "register") {
      users.set(data.nick, ws);
      ws.nick = data.nick;
    }

    if (data.type === "titan-alert") {
      for (const [nick, socket] of users) {
        if (socket.readyState === 1) {
          socket.send(JSON.stringify(data));
        }
      }
    }
  });

  ws.on("close", () => {
    if (ws.nick) users.delete(ws.nick);
  });
});
