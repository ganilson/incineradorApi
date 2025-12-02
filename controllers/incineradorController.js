const Incinerador = require('../models/Incinerador');
const { getIO } = require('../config/socket');

/**
 * Controller para gerenciar dados do Incinerador
 */

/**
 * Criar novo registro de dados do incinerador
 * POST /incinerador
 */
const criarDados = async (req, res) => {
    try {
        const { temperatura, pressao, potencia, tempoQueima } = req.body;

        // Validar dados
        if (temperatura === undefined || pressao === undefined ||
            potencia === undefined || tempoQueima === undefined) {
            return res.status(400).json({
                error: 'Todos os campos são obrigatórios: temperatura, pressao, potencia, tempoQueima'
            });
        }

        // Criar novo registro
        const novoRegistro = new Incinerador({
            titulo: 'Dados do Incinerador',
            temperatura,
            pressao,
            potencia,
            tempoQueima
        });

        // Salvar no banco de dados
        await novoRegistro.save();

        // Emitir evento Socket.IO para todos os clientes conectados
        try {
            const io = getIO();
            io.emit('novoDadoIncinerador', {
                titulo: novoRegistro.titulo,
                dados: novoRegistro.dados,
                temperatura: novoRegistro.temperatura,
                pressao: novoRegistro.pressao,
                potencia: novoRegistro.potencia,
                tempoQueima: novoRegistro.tempoQueima,
                timestamp: novoRegistro.createdAt
            });
        } catch (socketError) {
            console.log('Socket.IO não disponível:', socketError.message);
        }

        res.status(201).json({
            success: true,
            message: 'Dados salvos com sucesso',
            data: {
                id: novoRegistro._id,
                titulo: novoRegistro.titulo,
                dados: novoRegistro.dados,
                temperatura: novoRegistro.temperatura,
                pressao: novoRegistro.pressao,
                potencia: novoRegistro.potencia,
                tempoQueima: novoRegistro.tempoQueima,
                createdAt: novoRegistro.createdAt
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao salvar dados',
            message: error.message
        });
    }
};

/**
 * Obter todos os registros
 * GET /incinerador
 */
const obterTodos = async (req, res) => {
    try {
        const { limit = 50, page = 1 } = req.query;

        const registros = await Incinerador
            .find()
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        const total = await Incinerador.countDocuments();

        res.json({
            success: true,
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            data: registros
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao buscar dados',
            message: error.message
        });
    }
};

/**
 * Obter registro por ID
 * GET /incinerador/:id
 */
const obterPorId = async (req, res) => {
    try {
        const registro = await Incinerador.findById(req.params.id);

        if (!registro) {
            return res.status(404).json({
                error: 'Registro não encontrado'
            });
        }

        res.json({
            success: true,
            data: registro
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao buscar registro',
            message: error.message
        });
    }
};

/**
 * Obter últimos registros
 * GET /incinerador/ultimos/:quantidade
 */
const obterUltimos = async (req, res) => {
    try {
        const quantidade = parseInt(req.params.quantidade) || 10;

        const registros = await Incinerador
            .find()
            .sort({ createdAt: -1 })
            .limit(quantidade);

        res.json({
            success: true,
            quantidade: registros.length,
            data: registros
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao buscar últimos registros',
            message: error.message
        });
    }
};

/**
 * Deletar registro
 * DELETE /incinerador/:id
 */
const deletar = async (req, res) => {
    try {
        const registro = await Incinerador.findByIdAndDelete(req.params.id);

        if (!registro) {
            return res.status(404).json({
                error: 'Registro não encontrado'
            });
        }

        res.json({
            success: true,
            message: 'Registro deletado com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao deletar registro',
            message: error.message
        });
    }
};

/**
 * Obter estatísticas dos dados
 * GET /incinerador/stats
 */
const obterEstatisticas = async (req, res) => {
    try {
        const stats = await Incinerador.aggregate([
            {
                $group: {
                    _id: null,
                    temperaturaMedia: { $avg: '$temperatura' },
                    temperaturaMax: { $max: '$temperatura' },
                    temperaturaMin: { $min: '$temperatura' },
                    pressaoMedia: { $avg: '$pressao' },
                    pressaoMax: { $max: '$pressao' },
                    pressaoMin: { $min: '$pressao' },
                    potenciaMedia: { $avg: '$potencia' },
                    tempoQueimaMedia: { $avg: '$tempoQueima' },
                    totalRegistros: { $sum: 1 }
                }
            }
        ]);

        res.json({
            success: true,
            data: stats[0] || {}
        });
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao calcular estatísticas',
            message: error.message
        });
    }
};

module.exports = {
    criarDados,
    obterTodos,
    obterPorId,
    obterUltimos,
    deletar,
    obterEstatisticas
};
