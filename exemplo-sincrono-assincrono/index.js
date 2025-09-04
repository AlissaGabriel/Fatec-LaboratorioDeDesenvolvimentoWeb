import {readFile, readFileSync} from "fs";
import {readFile as readFilePromise} from "fs/promises";

//Síncrono
console.log("Iniciando a leitura Síncrona");
const sincro = readFileSync("dados.txt", "UTF-8");
console.log("Síncrona terminou: " + sincro);

console.log("");
//Callback
console.log("Iniciando a leitura Callback");
readFile("dados.txt", "UTF-8", (err, conteudo) => {
    if(err)
    {
        console.error("Erro ao ler o arquivo (callback):" + err);
        return;
    }
    console.log("Callback terminou: " + conteudo);
});

//Promise
console.log("Iniciando a leitura Promises");
readFilePromise("dados.txt", "UTF-8")
.then(conteudo=>console.log("Promise Terminou: ", conteudo))
.catch(Erro => console.log("Erro na Promise", Erro));

//Async/Await
console.log("Iniciando a leitura Async/Await");
async function ler(){
    try{
        const conteudo = await readFilePromise("dados.txt", "UTF-8");
        console.log("Async/Await terminou: ", conteudo);
    }catch(error){
        console.error("Erro no Async/Await", error);
    }
}

ler();
console.log("Terminou tudo!");