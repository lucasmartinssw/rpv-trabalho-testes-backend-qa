const request = require('supertest');
const app = require('../src/api');
const bankService = require('../src/bankService');

describe("Integração: API de Transferências", () => {

    // Reseta o banco antes de começar os testes da API
    beforeEach(() => {
        bankService.resetDb();
    });

    // 1. Caminho Feliz
    test('POST /transfer - Deve realizar transferência com sucesso (200)', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ 
                senderId: 1, 
                receiverId: 2, 
                amount: 100 
            });

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty("success", true);
        expect(response.body.newSenderBalance).toBe(900); 
    });

    // 2. Cenário Negativo (Saldo)
    test('POST /transfer - Deve retornar 400 se faltar saldo', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ 
                senderId: 1, 
                receiverId: 2, 
                amount: 5000 
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe("Saldo insuficiente");
    });

    // 3. Cenário de Limite (Valor Inválido)
    test('POST /transfer - Deve retornar 400 para valor negativo', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ 
                senderId: 1, 
                receiverId: 2, 
                amount: -50 
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe("Valor inválido");
    });

    // 4. Cenário de Entrada (Usuário Inexistente)
    test('POST /transfer - Deve retornar 404 se usuário não existir', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ 
                senderId: 999, 
                receiverId: 2, 
                amount: 50 
            });

        expect(response.statusCode).toBe(404);
        expect(response.body.error).toBe("Usuário não encontrado");
    });

    // 5. Validação de Payload
    test('POST /transfer - Deve retornar 400 se faltar dados no JSON', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ 
                senderId: 1, 
                receiverId: 2,
                // amount: 50 Faltando para teste
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe("Dados incompletos");
    });
});