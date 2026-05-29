const express = require('express');
const router = express.Router();

const { cadastrar, listar, buscarTodos, buscarPorId, atualizarUsuario, deletarUsuario } = require('../controller/usuario.controller.js');

router.post('/cadastrar', cadastrar);
router.get('/listar', listar);
router.get('/buscarTodos', buscarTodos);
router.get('/buscarPorId/:id', buscarPorId);
router.put('/atualizarUsuario/:id', atualizarUsuario);
router.delete('/deletarUsuario/:id', deletarUsuario);

module.exports = router;