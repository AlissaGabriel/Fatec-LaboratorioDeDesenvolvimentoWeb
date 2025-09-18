import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getToDos, deleteToDo } from "../api/ToDoApi";
import ToDoItem from "../components/ToDoItem";
import Style from "./TodoList.module.css";

export default function ToDoList() {
    const [toDos, setToDos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetch = async () => {
        try {
            setLoading(true);
            const res = await getToDos();
            setToDos(res.data.tarefas);
        } catch (error) {
            setError(error.Message || "Erro");
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => { fetch() }, []);
    const handleDelete = async (id) => {
        try{
            setLoading(true);
            await deleteToDo(id)
        }catch(error){
            setError(error.Message || "Erro");
        }finally{
            setLoading(false);
            fetch();
        }
    }
    return (
        <div>
            <div className={Style.header}>
                <h2 className={Style.title}>Tarefas</h2>
                <Link className= {Style.tasks} to="/new">Nova Tarefa</Link>
            </div>
            {loading && <p>Carregando</p>}
            {error && <p className={Style.error}>{error}</p>}
            <div className={Style.container}>
                {toDos?.length === 0 && !loading ? (
                    <p className={Style.noTasks}>Nenhuma Tarefa Encontrada</p>
                ):(
                    toDos?.map(toDo => (
                        <ToDoItem
                            key={toDo._id}
                            toDo={toDo}
                            onDelete={() => handleDelete(toDo._id)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
