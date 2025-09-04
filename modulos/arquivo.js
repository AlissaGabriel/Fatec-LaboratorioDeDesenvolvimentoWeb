//importou um módulo nativo do node fs
import chalk from "chalk";
import fs from "fs";
export default function arquivo()
{
    fs.readFile("dados.txt", "utf-8", (err, data)=>{
        if(err)
        {
            console.log(chalk.bold.red("Erro a ler o arquivo"));
            return;
        }
        console.log(chalk.bold.green("Dados do arquivo:", data));
    } 
    );
}