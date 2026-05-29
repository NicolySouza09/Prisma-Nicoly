const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    const data = req.body;
    const item = await prisma.usuario.create({ data });
    res.status(201).json(item).end();
};


const listar = async (req, res) => {
    const items = await prisma.usuario.findMany();
    res.status(200).json(items).end();
};

const buscarTodos = async (req, res) => {
    const usuarios = await prisma.usuario.findMany();
    res.status(200).json(usuarios).end();
};

const buscarPorId = async (req, res) => {
    const usuario = await prisma.usuario.findUnique({
        where: {
            id: Number(req.params.id)
        }
    });
    res.status(200).json(usuario).end();
};

const atualizarUsuario = async (req, res) => {
    const usuario = await prisma.usuario.update({
        where: {
            id: Number(req.params.id)
        },
        data: {
            ...req.body 
        }
    });
    res.status(200).json(usuario).end();
};

const deletarUsuario = async (req, res) => {
    const usuario = await prisma.usuario.delete({
        where: {
            id: Number(req.params.id)
        }
    });
    res.status(200).json(usuario).end();
};

module.exports = {
    cadastrar,
    listar,
    buscarTodos,
    buscarPorId,
    atualizarUsuario,
    deletarUsuario,
};