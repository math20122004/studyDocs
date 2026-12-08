import { atualizaTextoEditor } from "./documento.js";

const socket = io();

const emititTextoEditor = (dados) => {
  socket.emit("text_editor", dados);
};

socket.on("text_editor_clients", (text) => {
  atualizaTextoEditor(text);
});

const selecionarDocumento = (nome) => {
  socket.emit("selecionar_documento", nome, (texto) => {
    atualizaTextoEditor(texto);
  });
};

export { emititTextoEditor, selecionarDocumento };
