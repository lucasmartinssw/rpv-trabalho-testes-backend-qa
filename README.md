# 🏦 SENAI Bank API - QA & Refactoring

Este repositório contém o trabalho de **Garantia de Qualidade (QA)** e **Refatoração** da API de transferências do SENAI Bank. 

O objetivo foi auditar o código legado, corrigir falhas críticas de segurança e lógica (ACID) e implementar uma suíte de testes automatizados completa.

## 📋 Sobre o Projeto

O sistema original permitia transferências sem validação de saldo e retornava erros genéricos de servidor (HTTP 500). O trabalho consistiu em:

1.  **Code Review:** Análise estática do código para encontrar vulnerabilidades.
2.  **Refatoração:** Aplicação de correções para garantir a integridade dos dados.
3.  **Testes Automatizados:** Criação de testes Unitários e de Integração.

## 🛠️ Tecnologias Utilizadas

* **Node.js** & **Express** (Backend)
* **Jest** (Test Runner & Assertions)
* **Supertest** (Testes de Integração HTTP)

---

## 🚀 Instalação e Execução

### Pré-requisitos
* Node.js instalado.

### Passo a Passo

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Para rodar os testes:**
    Este comando executa a suíte completa (Unitários + Integração) e exibe o relatório no console.
    ```bash
    npm test
    ```

3.  **Para iniciar a API (Opcional):**
    ```bash
    npm start
    ```

---

## 🛡️ Principais Alterações (Refatoração)

Para garantir a qualidade e segurança da aplicação, foram realizadas as seguintes intervenções no código original:

### 1. Correção de Lógica Bancária (`src/bankService.js`)
* **Problema:** O código permitia transferências mesmo sem saldo, deixando contas negativas.
* **Solução:** Adicionada validação estrita: `if (balance < amount) throw Error`.
* **Segurança:** Bloqueio de valores negativos ou zero (evita injeção de valores inválidos).

### 2. Tratamento de Erros HTTP (`src/api.js`)
* **Problema:** A API retornava `HTTP 500 (Internal Server Error)` para erros do usuário.
* **Solução:** Implementação de `try/catch` inteligente:
    * Retorna **400 Bad Request** para falta de saldo ou dados inválidos.
    * Retorna **404 Not Found** se o usuário não existir.

---

## 🧪 Plano de Testes

A cobertura de testes foi desenhada para validar os cenários de sucesso e as "bordas" (casos de erro), garantindo robustez.

| ID | Tipo | Cenário | Resultado Esperado | Status HTTP |
|:---|:---|:---|:---|:---|
| **CT01** | Integração | **Caminho Feliz** (Transferência Válida) | Saldo descontado corretamente | `200 OK` |
| **CT02** | Integração | **Saldo Insuficiente** | Transação bloqueada | `400 Bad Request` |
| **CT03** | Integração | **Valor Negativo/Zero** | Transação bloqueada | `400 Bad Request` |
| **CT04** | Integração | **Usuário Inexistente** | Transação bloqueada | `404 Not Found` |
| **CT05** | Unitário | **Cálculo Matemático** | Validação da aritmética de débito/crédito | N/A |

---

## 📂 Estrutura do Projeto

```text
├── src/
│   ├── api.js           # Controller: Rotas e tratamento HTTP
│   └── bankService.js   # Service: Regras de negócio e dados em memória
├── tests/
│   ├── api.test.js      # Testes de Integração (Rota POST /transfer)
│   └── bankService.test.js # Testes Unitários (Lógica pura)
├── package.json
└── README.md