const express = require('express');
const bankService = require('./bankService');
const app = express();

app.use(express.json());

app.post('/transfer', (req, res) => {
    try {
        const { senderId, receiverId, amount } = req.body;
        
        // Validação de Input (Dados obrigatórios)
        if(!senderId || !receiverId || !amount) {
            return res.status(400).json({ error: "Dados incompletos" });
        }

        const result = bankService.transfer(senderId, receiverId, amount);
        
        // 200 OK ou 201 Created
        res.status(200).json(result);

    } catch (error) {
        // Tratamento de Exceções para Status HTTP corretos
        
        if (error.message === "Usuário não encontrado") {
            return res.status(404).json({ error: error.message });
        }
        
        if (error.message === "Saldo insuficiente" || error.message === "Valor inválido") {
            return res.status(400).json({ error: error.message });
        }

        // Erro genérico de servidor (caso o código quebre por outro motivo)
        res.status(500).json({ error: error.message });
    }
});

module.exports = app;