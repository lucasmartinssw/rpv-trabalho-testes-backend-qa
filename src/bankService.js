// Simulação de Banco de Dados em Memória
const users = [
    { id: 1, name: 'Alice', balance: 1000 },
    { id: 2, name: 'Bob', balance: 500 }
];

const bankService = {
    // Função para resetar o banco antes de cada teste
    resetDb: () => {
        users[0].balance = 1000;
        users[1].balance = 500;
    },

    getBalance: (userId) => {
        const user = users.find(u => u.id === userId);
        return user ? user.balance : null;
    },

    transfer: (senderId, receiverId, amount) => {
        const sender = users.find(u => u.id === senderId);
        const receiver = users.find(u => u.id === receiverId);

        // Validação 1: Existência (ACID - Consistência)
        if (!sender || !receiver) {
            throw new Error("Usuário não encontrado");
        }

        // Validação 2: Limite Inferior (Boundary Testing)
        if (amount <= 0) {
            throw new Error("Valor inválido");
        }

        // Validação 3: Saldo (Regra de Negócio)
        if (sender.balance < amount) {
            throw new Error("Saldo insuficiente");
        }

        // Execução da transação
        sender.balance -= amount;
        receiver.balance += amount;

        return {
            success: true,
            newSenderBalance: sender.balance,
            message: "Transferência realizada"
        };
    }
};

module.exports = bankService;