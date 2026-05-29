require('dotenv').config();
const express = require("express");
const cors = require("cors");

const usuarioRoute = require("./src/route/usuario.route")
const escolaRoute = require("./src/route/escola.route")
const alunoRoute = require("./src/route/aluno.route")

const app = express();
app.use(express.json());
app.use(cors());


app.use(usuarioRoute);
app.use(escolaRoute);
app.use(alunoRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Servidor rodando http://localhost:${PORT}`);
});
