const express = require('express');
const router = express.Router();
const exampleController = require('../controllers/exampleController');
const incineradorController = require('../controllers/incineradorController');

/**
 * Main Routes
 */

// GET / - Returns {"message": "OK"}
router.get('/', exampleController.getStatus);

// POST /emit - Example endpoint to emit Socket.IO event
router.post('/emit', exampleController.emitExampleEvent);

// POST /emit-room - Example endpoint to emit to specific room
router.post('/emit-room', exampleController.emitToRoom);

/**
 * Incinerador Routes
 */

// POST /incinerador - Criar novo registro de dados
router.post('/incinerador', incineradorController.criarDados);

// GET /incinerador - Obter todos os registros (com paginação)
router.get('/incinerador', incineradorController.obterTodos);

// GET /incinerador/stats - Obter estatísticas
router.get('/incinerador/stats', incineradorController.obterEstatisticas);

// GET /incinerador/ultimos/:quantidade - Obter últimos N registros
router.get('/incinerador/ultimos/:quantidade', incineradorController.obterUltimos);

// GET /incinerador/:id - Obter registro por ID
router.get('/incinerador/:id', incineradorController.obterPorId);

// DELETE /incinerador/:id - Deletar registro
router.delete('/incinerador/:id', incineradorController.deletar);

module.exports = router;
