import express from "express";
import cors from "cors";
import routes from "./Routes/routes.js";

const app = new express;

//json - troca de mensagens entre o backend e frontend
app.use(express.json())

//cors - comunicação entre 
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}))

app.use("/ToDo", routes); //usar essa rota no postaman
app.listen(5000);