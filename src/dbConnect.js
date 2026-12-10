import "dotenv/config";
import { MongoClient } from "mongodb";

const cliente = new MongoClient(process.env.STRING_CONNECTION);

let documentosColecao;

try {
  await cliente.connect();

  const db = cliente.db("alura-websockets");

  documentosColecao = db.collection("documentos");

  console.log("Conecta ao banco com sucesso!");
} catch (error) {
  console.log(error);
}

export { documentosColecao };
