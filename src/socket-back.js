import { text } from "express";
import io from "./server.js";

const documentos = [
  {
    nome: "JavaScript",
    texto: "Texto js...",
  },
  {
    nome: "Node",
    texto: "Texto node...",
  },
  {
    nome: "Socket.io",
    texto: "Texto socket...",
  },
];

io.on("connection", (socket) => {
  console.log("Um cliente se conectou. ID:", socket.id);

  socket.on("selecionar_documento", (nomeDocumento, devolverTexto) => {
    socket.join(nomeDocumento);

    const documento = encontrarDocumento(nomeDocumento);

    if (documento) {
      // socket.emit("texto_documento", text_editor_clients.texto)

      devolverTexto(documento.texto);
    }
  });

  socket.on("text_editor", ({ texto, nomeDocumento }) => {
    // socket.broadcast.emit("text_editor_clients", text);
    const documento = encontrarDocumento(nomeDocumento);

    if (documento) {
      documento.texto = texto;
      
      socket.to(nomeDocumento).emit("text_editor_clients", texto);
    }
  });
});

const encontrarDocumento = (nomeDocumento) => {
  const documento = documentos.find(
    (documento) => documento.nome === nomeDocumento,
  );

  return documento;
};
