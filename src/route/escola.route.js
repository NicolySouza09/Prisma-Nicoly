const express = require('express');
const router = express.Router();

const { cadastrarEscola, listarEscolas,  buscarEscolaPorId } = require('../controller/escola.controller');

router.post('/escolas', cadastrarEscola);
router.get('/escolas', listarEscolas);
router.get('/escolas/:id', buscarEscolaPorId);

module.exports = router;