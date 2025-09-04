import mongoose from "mongoose";

//criando conexão com banco de dados
async function main(){
    //await mongoose.conect("mongodb://localhost:27017/ToDo");
    await mongoose.conect("mongodb://127.0.0.1:27017/ToDo");
}
main.catch((err) => console.log(err));

export default mongoose();