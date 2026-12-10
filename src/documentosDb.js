import { documentosColecao } from "./dbConnect.js";

const obterDocumentos = () => {
  const documentos = documentosColecao.find().toArray();

  return documentos;
};

const adicionarDocumento = (nome) => {
  const resultado = documentosColecao.insertOne({
    nome,
    texto: "",
  });

  return resultado;
};

const encontrarDocumento = (nomeDocumento) => {
  const documento = documentosColecao.findOne({
    nome: nomeDocumento,
  });

  return documento;
};

const atualizaDocumento = (nome, texto) => {
  const atualizacao = documentosColecao.updateOne(
    { nome },
    { $set: { texto } },
  );

  return atualizacao;
};

const excluirDocumento = (nome) => {
  const excluir = documentosColecao.deleteOne({
    nome,
  });

  return excluir;
};

export {
  encontrarDocumento,
  atualizaDocumento,
  obterDocumentos,
  adicionarDocumento,
  excluirDocumento,
};
