/**
 * Script de teste para a API do Incinerador
 * Execute com: node test-api.js
 */

const axios = require('axios');

const API_URL = 'http://localhost:3000';

// Cores para console
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testarAPI() {
    log('\n🧪 Iniciando testes da API do Incinerador\n', 'cyan');

    try {
        // Teste 1: Verificar se API está online
        log('1️⃣  Testando endpoint GET /', 'yellow');
        const statusResponse = await axios.get(`${API_URL}/`);
        log(`✅ Resposta: ${JSON.stringify(statusResponse.data)}`, 'green');

        // Teste 2: Criar novo registro
        log('\n2️⃣  Criando novo registro de dados', 'yellow');
        const novosDados = {
            temperatura: 850.5,
            pressao: 1.25,
            potencia: 85.0,
            tempoQueima: 120.5
        };
        log(`Enviando: ${JSON.stringify(novosDados, null, 2)}`, 'blue');

        const createResponse = await axios.post(`${API_URL}/incinerador`, novosDados);
        log(`✅ Dados salvos com sucesso!`, 'green');
        log(`ID: ${createResponse.data.data.id}`, 'green');
        log(`Dados formatados: ${createResponse.data.data.dados}`, 'green');

        const registroId = createResponse.data.data.id;

        // Teste 3: Criar mais alguns registros para estatísticas
        log('\n3️⃣  Criando registros adicionais para teste', 'yellow');
        const dadosAdicionais = [
            { temperatura: 820.0, pressao: 1.15, potencia: 80.0, tempoQueima: 110.0 },
            { temperatura: 875.5, pressao: 1.35, potencia: 90.0, tempoQueima: 130.0 },
            { temperatura: 840.0, pressao: 1.20, potencia: 82.5, tempoQueima: 115.0 }
        ];

        for (const dados of dadosAdicionais) {
            await axios.post(`${API_URL}/incinerador`, dados);
        }
        log(`✅ ${dadosAdicionais.length} registros adicionais criados`, 'green');

        // Teste 4: Obter últimos 5 registros
        log('\n4️⃣  Obtendo últimos 5 registros', 'yellow');
        const ultimosResponse = await axios.get(`${API_URL}/incinerador/ultimos/5`);
        log(`✅ ${ultimosResponse.data.quantidade} registros encontrados`, 'green');

        // Teste 5: Obter estatísticas
        log('\n5️⃣  Obtendo estatísticas', 'yellow');
        const statsResponse = await axios.get(`${API_URL}/incinerador/stats`);
        const stats = statsResponse.data.data;
        log(`✅ Estatísticas calculadas:`, 'green');
        log(`   📊 Total de registros: ${stats.totalRegistros}`, 'blue');
        log(`   🌡️  Temperatura média: ${stats.temperaturaMedia?.toFixed(2)} °C`, 'blue');
        log(`   🌡️  Temperatura máxima: ${stats.temperaturaMax} °C`, 'blue');
        log(`   🌡️  Temperatura mínima: ${stats.temperaturaMin} °C`, 'blue');
        log(`   💨 Pressão média: ${stats.pressaoMedia?.toFixed(2)} bar`, 'blue');
        log(`   ⚡ Potência média: ${stats.potenciaMedia?.toFixed(2)}%`, 'blue');
        log(`   ⏱️  Tempo médio de queima: ${stats.tempoQueimaMedia?.toFixed(2)} s`, 'blue');

        // Teste 6: Obter registro específico por ID
        log('\n6️⃣  Obtendo registro por ID', 'yellow');
        const getByIdResponse = await axios.get(`${API_URL}/incinerador/${registroId}`);
        log(`✅ Registro encontrado:`, 'green');
        log(`   Temperatura: ${getByIdResponse.data.data.temperatura} °C`, 'blue');
        log(`   Pressão: ${getByIdResponse.data.data.pressao} bar`, 'blue');

        // Teste 7: Listar todos com paginação
        log('\n7️⃣  Listando todos os registros (página 1, limite 3)', 'yellow');
        const listResponse = await axios.get(`${API_URL}/incinerador?limit=3&page=1`);
        log(`✅ ${listResponse.data.data.length} registros na página 1`, 'green');
        log(`   Total no banco: ${listResponse.data.total}`, 'blue');

        // Teste 8: Deletar registro
        log('\n8️⃣  Deletando registro criado no teste', 'yellow');
        await axios.delete(`${API_URL}/incinerador/${registroId}`);
        log(`✅ Registro deletado com sucesso`, 'green');

        // Resumo final
        log('\n✅ Todos os testes concluídos com sucesso! 🎉\n', 'green');

    } catch (error) {
        log(`\n❌ Erro durante os testes:`, 'red');
        if (error.response) {
            log(`Status: ${error.response.status}`, 'red');
            log(`Dados: ${JSON.stringify(error.response.data, null, 2)}`, 'red');
        } else if (error.request) {
            log(`Servidor não respondeu. Certifique-se de que a API está rodando em ${API_URL}`, 'red');
        } else {
            log(error.message, 'red');
        }
        process.exit(1);
    }
}

// Executar testes
log('🚀 API do Incinerador - Script de Teste', 'cyan');
log(`🌐 URL da API: ${API_URL}\n`, 'cyan');

testarAPI();
