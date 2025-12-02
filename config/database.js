const mongoose = require('mongoose');

/**
 * Database configuration
 */
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/incinerador';

/**
 * Connect to MongoDB
 */
const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ MongoDB conectado com sucesso');
    } catch (error) {
        console.error('❌ Erro ao conectar ao MongoDB:', error.message);
        // Não encerrar o processo, permitir que a aplicação continue
        console.log('⚠️  Aplicação continuará sem banco de dados');
    }
};

/**
 * Mongoose connection events
 */
mongoose.connection.on('disconnected', () => {
    console.log('⚠️  MongoDB desconectado');
});

mongoose.connection.on('error', (err) => {
    console.error('❌ Erro no MongoDB:', err);
});

module.exports = connectDB;
