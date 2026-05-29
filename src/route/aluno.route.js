const express = require('express');
const router = express.Router();

const {listarAlunos, cadastrarAluno, deletarAluno }  = require('../controller/aluno.controller'); 


router.post('/alunos', cadastrarAluno);
router.get('/alunos', listarAlunos);
router.delete('/alunos/:id', deletarAluno);

module.exports = router;