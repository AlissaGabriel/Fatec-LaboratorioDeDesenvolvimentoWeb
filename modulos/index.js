import chalk from "chalk";
import {soma} from "./math.js";
import subtracao from "./math.js";
import arquivo from "./arquivo.js";
const re1 = soma(2,4);
console.log(chalk.blue.bold(`A soma = ${re1}`));
const re2 = subtracao(2,4);
console.log(`A subtração = ${re2}`);

arquivo();