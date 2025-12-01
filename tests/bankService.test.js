const bankService = require('../src/bankService');

describe('Unitários: Lógica do BankService', () => {

    // Reseta os dados antes de CADA teste (evita falso-positivo)
    beforeEach(() => {
        bankService.resetDb();
    });

    test('Cenário Positivo: Deve descontar o saldo corretamente', () => {
        // Alice (1000) transfere 100 para Bob
        const resultado = bankService.transfer(1, 2, 100);

        expect(resultado.success).toBe(true);
        expect(resultado.newSenderBalance).toBe(900); // 1000 - 100
        expect(bankService.getBalance(2)).toBe(600);  // Bob: 500 + 100
    });

    test('Cenário Negativo: Não deve permitir transferência sem saldo', () => {
        // Alice tenta transferir 2000 (só tem 1000)
        expect(() => {
            bankService.transfer(1, 2, 2000);
        }).toThrow("Saldo insuficiente");
    });

    test('Teste de Limite: Não deve aceitar valor zero ou negativo', () => {
        expect(() => {
            bankService.transfer(1, 2, -50);
        }).toThrow("Valor inválido");
        
        expect(() => {
            bankService.transfer(1, 2, 0);
        }).toThrow("Valor inválido");
    });

    test('Teste de Entrada: Deve falhar se usuário não existir', () => {
        expect(() => {
            bankService.transfer(1, 9999, 50);
        }).toThrow("Usuário não encontrado");
    });
});