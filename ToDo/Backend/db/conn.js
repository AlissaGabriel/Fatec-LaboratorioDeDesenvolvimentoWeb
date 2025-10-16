import mongoose from "mongoose";

//criando conexão com banco de dados
async function main(){
    //await mongoose.conect("mongodb://localhost:27017/ToDo");
    await mongoose.connect("mongodb://127.0.0.1:27017/ToDo");
    console.log("Conectou mongodb");
}
main().catch((err) => console.log(err));

export default mongoose;