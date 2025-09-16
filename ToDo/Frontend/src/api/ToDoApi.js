import axios from "axios";
const api = axios.create({
    baseURL:"http://localhost:5000/ToDo",
    headers: {
        "Content-Type": "application/json"
    }
})
export const getToDos = () => api.get("/getAll");
export const createToDo = (payload)=> api.post("/Create", payload);
export const deleteToDo = (id) => api.delete(`/${id}`); 
export default api;