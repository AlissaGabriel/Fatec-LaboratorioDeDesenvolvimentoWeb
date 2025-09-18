import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getToDos, deleteToDo } from "../api/ToDoApi";
import ToDoItem from "../components/ToDoItem";

export default function ToDoList() {
    const [toDos, setToDos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetch = async () => {
        try {
            setLoading(true);
            const res = await getToDos();
            setToDos(res);
        } catch (error) {
            setError(error.Message || "Erro");
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => { fetch() }, []);
    const handleDelete = async (id) => {

    }
    return (
        <div>
            <div>
                <h2>Tarefas</h2>
                <Link to="/new">Nova Tarefa</Link>
            </div>
            {loading && <p>Carregando</p>}
            {error && <p>{error}</p>}
            <div>
                {toDos?.length === 0 && !loading ? (<p>Nenhuma Tarefa Encontrada</p>
                ) : (
                    toDos?.map(toDo => (
                        <ToDoItem
                            key={toDo._id}
                            toDo = {toDo}
                            onDelete={()=>handleDelete(toDo._id)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
