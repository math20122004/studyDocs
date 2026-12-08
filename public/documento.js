import {
  emititTextoEditor,
  selecionarDocumento,
} from "./socket-front-documento.js";

const parametros = new URLSearchParams(window.location.search);
const nomeDocumento = parametros.get("nome");

const textEditor = document.getElementById("editor-texto");
const tituloDocumento = document.getElementById("titulo-documento");

tituloDocumento.textContent = nomeDocumento || "Documento sem título";

selecionarDocumento(nomeDocumento);

textEditor.addEventListener("keyup", () => {
  emititTextoEditor({ texto: textEditor.value, nomeDocumento });
});

const atualizaTextoEditor = (texto) => {
  textEditor.value = texto;
};

export { atualizaTextoEditor };
