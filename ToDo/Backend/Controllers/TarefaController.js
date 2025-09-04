import Tarefa from "../Models/Tarefa.js";
import { Types } from "mongoose";

export default class tarefaController {
    static async create(req, res) {
        const { titulo, descricao, dataLimite, situacao } = req.body;

        if(!titulo){
            return res.status(422).json({message: "Preencha o Título"});
        }
        if(!descricao){
            return res.status(422).json({message: "Preencha a descrição"});
        }
        if(!dataLimite){
            return res.status(422).json({ message: "Preencha a data limite"});
        }
        if(!situacao){
            return res.status(422).json({ message: "Preencha a situação"});
        }
        const tarefa = new Tarefa({
            titulo,
            descricao,
            dataLimite,
            situacao
        });
        try{
            const novaTarefa = await tarefa.save();
            return res.status(200).json({message: "Tarefa inserida com sucesso!", novaTarefa});
        }catch{
            
        }
    }
}