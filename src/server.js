import express from "express";
import url from "url";
import path from "path";
import http from "http";
import { Server } from "socket.io";

const app = express();
const port = process.env.port || 3000;

const fileActual = url.fileURLToPath(import.meta.url);
const directPublic = path.join(fileActual, "../..", "public");

app.use(express.static(directPublic));

const serverHttp = http.createServer(app);

serverHttp.listen(port, () =>
  console.log(`Servidor escutando na porta ${port}`),
);

const io = new Server(serverHttp);

io.on("connection", () => {
  console.log("Um cliente se conectou");
});
