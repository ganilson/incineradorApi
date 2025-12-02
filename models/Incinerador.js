const mongoose = require('mongoose');

/**
 * Schema para dados do Incinerador
 */
const incineradorSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        default: 'Dados do Incinerador'
    },
    temperatura: {
        type: Number,
        required: true,
        description: 'Temperatura em graus Celsius'
    },
    pressao: {
        type: Number,
        required: true,
        description: 'Pressão em bar'
    },
    potencia: {
        type: Number,
        required: true,
        description: 'Potência em percentagem'
    },
    tempoQueima: {
        type: Number,
        required: true,
        description: 'Tempo de incineração em segundos'
    },
    dados: {
        type: String,
        description: 'String formatada com todos os dados'
    }
}, {
    timestamps: true // Adiciona createdAt e updatedAt automaticamente
});

/**
 * Método para formatar os dados como string
 * Similar ao formato do JSON do Arduino
 */
incineradorSchema.methods.formatarDados = function () {
    return `Temperatura: ${this.temperatura.toFixed(1)} C, ` +
        `Pressão: ${this.pressao.toFixed(2)} bar, ` +
        `Potência: ${this.potencia.toFixed(1)}%, ` +
        `Tempo de incineração: ${this.tempoQueima.toFixed(1)} s`;
};

/**
 * Middleware para atualizar o campo 'dados' antes de salvar
 */
incineradorSchema.pre('save', function (next) {
    this.dados = this.formatarDados();
    next();
});

/**
 * Método estático para criar registro a partir de dados do Arduino
 */
incineradorSchema.statics.criarDeArduino = function (temperatura, pressao, potencia, tempoQueima) {
    return new this({
        titulo: 'Dados do Incinerador',
        temperatura,
        pressao,
        potencia,
        tempoQueima
    });
};

const Incinerador = mongoose.model('Incinerador', incineradorSchema);

module.exports = Incinerador;
