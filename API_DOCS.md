# 📚 Documentação da API - Incinerador

## Base URL
```
http://localhost:3000
```

---

## 🔥 Endpoints do Incinerador

### 1️⃣ Criar Novo Registro

**Endpoint:** `POST /incinerador`

**Descrição:** Salva novos dados do incinerador no banco de dados e emite evento Socket.IO.

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "temperatura": 850.5,
  "pressao": 1.25,
  "potencia": 85.0,
  "tempoQueima": 120.5
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Dados salvos com sucesso",
  "data": {
    "id": "674d8f9a1234567890abcdef",
    "titulo": "Dados do Incinerador",
    "dados": "Temperatura: 850.5 C, Pressão: 1.25 bar, Potência: 85.0%, Tempo de incineração: 120.5 s",
    "temperatura": 850.5,
    "pressao": 1.25,
    "potencia": 85.0,
    "tempoQueima": 120.5,
    "createdAt": "2025-12-02T13:00:00.000Z"
  }
}
```

**Socket.IO Event Emitido:**
- Event: `novoDadoIncinerador`
- Payload: Mesmo objeto do `data` na resposta

**Exemplo cURL:**
```bash
curl -X POST http://localhost:3000/incinerador \
  -H "Content-Type: application/json" \
  -d '{
    "temperatura": 850.5,
    "pressao": 1.25,
    "potencia": 85.0,
    "tempoQueima": 120.5
  }'
```

---

### 2️⃣ Listar Todos os Registros

**Endpoint:** `GET /incinerador`

**Descrição:** Retorna todos os registros com paginação.

**Query Parameters:**
- `limit` (opcional, padrão: 50) - Registros por página
- `page` (opcional, padrão: 1) - Número da página

**Exemplo:** `GET /incinerador?limit=10&page=2`

**Response (200 OK):**
```json
{
  "success": true,
  "total": 150,
  "page": 2,
  "limit": 10,
  "data": [
    {
      "_id": "674d8f9a1234567890abcdef",
      "titulo": "Dados do Incinerador",
      "temperatura": 850.5,
      "pressao": 1.25,
      "potencia": 85.0,
      "tempoQueima": 120.5,
      "dados": "Temperatura: 850.5 C, Pressão: 1.25 bar, Potência: 85.0%, Tempo de incineração: 120.5 s",
      "createdAt": "2025-12-02T13:00:00.000Z",
      "updatedAt": "2025-12-02T13:00:00.000Z"
    }
    // ... mais 9 registros
  ]
}
```

**Exemplo cURL:**
```bash
curl http://localhost:3000/incinerador?limit=10&page=1
```

---

### 3️⃣ Obter Estatísticas

**Endpoint:** `GET /incinerador/stats`

**Descrição:** Retorna estatísticas agregadas de todos os dados.

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "temperaturaMedia": 845.2,
    "temperaturaMax": 950.0,
    "temperaturaMin": 750.0,
    "pressaoMedia": 1.23,
    "pressaoMax": 1.50,
    "pressaoMin": 1.00,
    "potenciaMedia": 82.5,
    "tempoQueimaMedia": 115.3,
    "totalRegistros": 150
  }
}
```

**Exemplo cURL:**
```bash
curl http://localhost:3000/incinerador/stats
```

---

### 4️⃣ Obter Últimos N Registros

**Endpoint:** `GET /incinerador/ultimos/:quantidade`

**Descrição:** Retorna os últimos N registros ordenados por data de criação.

**Path Parameters:**
- `quantidade` - Número de registros a retornar

**Exemplo:** `GET /incinerador/ultimos/5`

**Response (200 OK):**
```json
{
  "success": true,
  "quantidade": 5,
  "data": [
    // Array com os 5 registros mais recentes
  ]
}
```

**Exemplo cURL:**
```bash
curl http://localhost:3000/incinerador/ultimos/5
```

---

### 5️⃣ Obter Registro por ID

**Endpoint:** `GET /incinerador/:id`

**Descrição:** Retorna um registro específico pelo ID.

**Path Parameters:**
- `id` - ID do registro (MongoDB ObjectId)

**Exemplo:** `GET /incinerador/674d8f9a1234567890abcdef`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "674d8f9a1234567890abcdef",
    "titulo": "Dados do Incinerador",
    "temperatura": 850.5,
    "pressao": 1.25,
    "potencia": 85.0,
    "tempoQueima": 120.5,
    "dados": "Temperatura: 850.5 C, Pressão: 1.25 bar, Potência: 85.0%, Tempo de incineração: 120.5 s",
    "createdAt": "2025-12-02T13:00:00.000Z",
    "updatedAt": "2025-12-02T13:00:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "error": "Registro não encontrado"
}
```

**Exemplo cURL:**
```bash
curl http://localhost:3000/incinerador/674d8f9a1234567890abcdef
```

---

### 6️⃣ Deletar Registro

**Endpoint:** `DELETE /incinerador/:id`

**Descrição:** Deleta um registro específico pelo ID.

**Path Parameters:**
- `id` - ID do registro (MongoDB ObjectId)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Registro deletado com sucesso"
}
```

**Response (404 Not Found):**
```json
{
  "error": "Registro não encontrado"
}
```

**Exemplo cURL:**
```bash
curl -X DELETE http://localhost:3000/incinerador/674d8f9a1234567890abcdef
```

---

## 🔌 Socket.IO Events

### Conectar ao Socket.IO

```javascript
const socket = io('http://localhost:3000');

socket.on('connect', () => {
  console.log('Conectado!', socket.id);
});
```

### Event: `novoDadoIncinerador`

**Descrição:** Emitido automaticamente quando novos dados são salvos via POST /incinerador

**Payload:**
```json
{
  "titulo": "Dados do Incinerador",
  "dados": "Temperatura: 850.5 C, Pressão: 1.25 bar, Potência: 85.0%, Tempo de incineração: 120.5 s",
  "temperatura": 850.5,
  "pressao": 1.25,
  "potencia": 85.0,
  "tempoQueima": 120.5,
  "timestamp": "2025-12-02T13:00:00.000Z"
}
```

**Exemplo de uso:**
```javascript
socket.on('novoDadoIncinerador', (data) => {
  console.log('Novos dados recebidos:', data);
  // Atualizar UI, gráficos, etc.
});
```

---

## 📊 Schema do Banco de Dados

### Collection: `incineradors`

```javascript
{
  _id: ObjectId,              // ID único do MongoDB
  titulo: String,             // "Dados do Incinerador"
  temperatura: Number,        // Temperatura em °C
  pressao: Number,            // Pressão em bar
  potencia: Number,           // Potência em %
  tempoQueima: Number,        // Tempo em segundos
  dados: String,              // String formatada (auto-gerada)
  createdAt: Date,            // Data de criação (automático)
  updatedAt: Date             // Data de atualização (automático)
}
```

---

## ⚠️ Códigos de Erro

| Código | Descrição |
|--------|-----------|
| 200 | OK - Requisição bem-sucedida |
| 201 | Created - Recurso criado com sucesso |
| 400 | Bad Request - Dados inválidos ou faltando |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro no servidor |

---

## 🧪 Testando a API

### Usando o Cliente HTML

1. Abra `test-client.html` no navegador
2. Teste todos os endpoints visualmente
3. Veja eventos Socket.IO em tempo real

### Usando Postman

1. Importe a collection (criar arquivo JSON separado se necessário)
2. Configure a base URL: `http://localhost:3000`
3. Teste cada endpoint

### Usando cURL

Veja os exemplos acima em cada endpoint.

---

## 💡 Dicas de Integração

### Arduino/ESP32

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

void enviarDados(float temp, float press, float pot, float tempo) {
  HTTPClient http;
  http.begin("http://seu-servidor:3000/incinerador");
  http.addHeader("Content-Type", "application/json");
  
  StaticJsonDocument<200> doc;
  doc["temperatura"] = temp;
  doc["pressao"] = press;
  doc["potencia"] = pot;
  doc["tempoQueima"] = tempo;
  
  String json;
  serializeJson(doc, json);
  
  int httpCode = http.POST(json);
  
  if (httpCode == 201) {
    Serial.println("Dados enviados com sucesso!");
  }
  
  http.end();
}
```

### Python

```python
import requests

def enviar_dados(temperatura, pressao, potencia, tempo_queima):
    url = "http://localhost:3000/incinerador"
    data = {
        "temperatura": temperatura,
        "pressao": pressao,
        "potencia": potencia,
        "tempoQueima": tempo_queima
    }
    
    response = requests.post(url, json=data)
    return response.json()
```

### JavaScript/Node.js

```javascript
const axios = require('axios');

async function enviarDados(temperatura, pressao, potencia, tempoQueima) {
  try {
    const response = await axios.post('http://localhost:3000/incinerador', {
      temperatura,
      pressao,
      potencia,
      tempoQueima
    });
    console.log('Dados salvos:', response.data);
  } catch (error) {
    console.error('Erro:', error.message);
  }
}
```
