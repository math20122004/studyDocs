import { alertarERedirecionar, atualizaTextoEditor } from "./documento.js";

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

const emititExcluirDocumento = (nome) => {
  socket.emit("excluir_documento", nome);
};

socket.on("excluir_documento_sucesso", (nome) => {
  alertarERedirecionar(nome);
});

export { emititTextoEditor, selecionarDocumento, emititExcluirDocumento };
