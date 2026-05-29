const prisma = require('../data/prisma.js');

// 1. Cadastrar Escola
const cadastrarEscola = async (req, res) => {
    try {
        const { nome, endereco } = req.body;

        // VALIDAÇÃO: Verifica se os campos obrigatórios foram enviados
        if (!nome || !endereco) {
            return res.status(400).json({ erro: "Os campos 'nome' e 'endereco' são obrigatórios." });
        }

        const novaEscola = await prisma.escola.create({
            data: { nome, endereco }
        });

        res.status(201).json(novaEscola).end();
    } catch (error) {
        console.error("Erro ao cadastrar escola:", error);
        res.status(500).json({ erro: "Erro interno ao cadastrar escola." });
    }
};

// 2. Listar Todas as Escolas
const listarEscolas = async (req, res) => {
    try {
        const escolas = await prisma.escola.findMany();
        res.status(200).json(escolas).end();
    } catch (error) {
        console.error("Erro ao listar escolas:", error);
        res.status(500).json({ erro: "Erro interno ao buscar escolas." });
    }
};

// 3. Buscar Escola por ID
const buscarEscolaPorId = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ erro: "ID inválido. Deve ser um número." });
        }

        const escola = await prisma.escola.findUnique({ where: { id } });

        if (!escola) {
            return res.status(404).json({ erro: "Escola não encontrada." });
        }

        res.status(200).json(escola).end();
    } catch (error) {
        console.error("Erro ao buscar escola:", error);
        res.status(500).json({ erro: "Erro interno ao buscar escola." });
    }
};

module.exports = {
    cadastrarEscola,
    listarEscolas,
    buscarEscolaPorId
};