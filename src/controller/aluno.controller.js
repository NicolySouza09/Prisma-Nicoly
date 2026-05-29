const prisma = require('../data/prisma.js');


const cadastrarAluno = async (req, res) => {
    try {
        const { nome, idade, escolaId } = req.body;

        
        if (!nome || !idade || !escolaId) {
            return res.status(400).json({ erro: "Os campos 'nome', 'idade' e 'escolaId' são obrigatórios." });
        }

        
        if (isNaN(Number(idade))) {
            return res.status(400).json({ erro: "A idade deve ser um número válido." });
        }


        const escolaExiste = await prisma.escola.findUnique({
            where: { id: Number(escolaId) }
        });

        if (!escolaExiste) {
            return res.status(404).json({ erro: "A escola informada (escolaId) não existe." });
        }

 
        const novoAluno = await prisma.aluno.create({
            data: {
                nome,
                idade: Number(idade),
                escolaId: Number(escolaId)
            }
        });

        res.status(201).json(novoAluno).end();
    } catch (error) {
        console.error("Erro ao cadastrar aluno:", error);
        res.status(500).json({ erro: "Erro interno ao cadastrar aluno." });
    }
};


const listarAlunos = async (req, res) => {
    try {
        // O include faz um JOIN no banco e traz a escola de cada aluno
        const alunos = await prisma.aluno.findMany({
            include: { escola: true } 
        });
        res.status(200).json(alunos).end();
    } catch (error) {
        console.error("Erro ao listar alunos:", error);
        res.status(500).json({ erro: "Erro interno ao buscar alunos." });
    }
};

const deletarAluno = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ erro: "ID inválido." });
        }

        const alunoExiste = await prisma.aluno.findUnique({ where: { id } });
        if (!alunoExiste) {
            return res.status(404).json({ erro: "Aluno não encontrado para exclusão." });
        }

        await prisma.aluno.delete({ where: { id } });
        res.status(200).json({ mensagem: "Aluno deletado com sucesso." }).end();
    } catch (error) {
        console.error("Erro ao deletar aluno:", error);
        res.status(500).json({ erro: "Erro interno ao deletar aluno." });
    }
};

module.exports = {
    cadastrarAluno,
    listarAlunos,
    deletarAluno
};