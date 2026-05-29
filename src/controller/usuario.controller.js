const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const data = req.body;

        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({ erro: "Os dados do usuário são obrigatórios." });
        }
        if (!data.email) {
            return res.status(400).json({ erro: "O campo email é obrigatório." });
        }

        const item = await prisma.usuario.create({ data });
        res.status(201).json(item).end();
        
    } catch (error) {
        // CATCH: Se der erro (ex: e-mail duplicado), o servidor não cai
        console.error("Erro ao cadastrar:", error);
        res.status(500).json({ erro: "Erro interno ao cadastrar usuário." });
    }
};

const listar = async (req, res) => {
    try {
        const items = await prisma.usuario.findMany();
        res.status(200).json(items).end();
    } catch (error) {
        console.error("Erro ao listar:", error);
        res.status(500).json({ erro: "Erro ao buscar usuários." });
    }
};


const buscarTodos = async (req, res) => {
    try {
        const usuarios = await prisma.usuario.findMany();
        res.status(200).json(usuarios).end();
    } catch (error) {
        console.error("Erro ao buscar todos:", error);
        res.status(500).json({ erro: "Erro ao buscar usuários." });
    }
};

const buscarPorId = async (req, res) => {
    try {
        const id = Number(req.params.id);

        // IsNaN --> é um numero?
        if (isNaN(id)) {
            return res.status(400).json({ erro: "ID inválido. Deve ser um número." });
        }

        const usuario = await prisma.usuario.findUnique({ where: { id } });

        // Verifica se o usuário realmente existe no banco
        if (!usuario) {
            return res.status(404).json({ erro: "Usuário não encontrado." });
        }

        res.status(200).json(usuario).end();
    } catch (error) {
        console.error("Erro ao buscar por ID:", error);
        res.status(500).json({ erro: "Erro ao buscar o usuário." });
    }
};

const atualizarUsuario = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ erro: "ID inválido." });
        }

        //  verifica se o usuário existe antes de tentar atualizar
        const usuarioExiste = await prisma.usuario.findUnique({ where: { id } });
        if (!usuarioExiste) {
            return res.status(404).json({ erro: "Usuário não encontrado para atualização." });
        }

        const usuario = await prisma.usuario.update({
            where: { id },
            data: { ...req.body }
        });
        
        res.status(200).json(usuario).end();
    } catch (error) {
        console.error("Erro ao atualizar:", error);
        res.status(500).json({ erro: "Erro ao atualizar usuário." });
    }
};

const deletarUsuario = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ erro: "ID inválido." });
        }

        // verifica se existe antes de deletar 
        const usuarioExiste = await prisma.usuario.findUnique({ where: { id } });
        if (!usuarioExiste) {
            return res.status(404).json({ erro: "Usuário não encontrado para exclusão." });
        }

        await prisma.usuario.delete({ where: { id } });
        res.status(200).json({ mensagem: "Usuário deletado com sucesso." }).end();
    } catch (error) {
        console.error("Erro ao deletar:", error);
        res.status(500).json({ erro: "Erro ao deletar usuário." });
    }
};

module.exports = {
    cadastrar,
    listar,
    buscarTodos,
    buscarPorId,
    atualizarUsuario,
    deletarUsuario,
};