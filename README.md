# Automação de Fluxos e Relatórios com Puppeteer

Projeto em **Node.js + Puppeteer** criado para demonstrar automação de fluxos web, validação de cenários ponta a ponta, captura automática de evidências (screenshots) e geração de relatórios estruturados em **JSON** e **HTML**.

> A aplicação alvo utilizada é o ambiente público de demonstração [the-internet.herokuapp.com/login](https://the-internet.herokuapp.com/login), sem uso de dados sensíveis ou corporativos.

---

## O que o projeto faz

- Executa cenários estruturados de login (**válido**, **senha inválida** e **usuário inválido**).
- Valida redirecionamento de URL e mensagens exibidas na interface.
- Captura **screenshot automático** em caso de falha (e opcionalmente em cenários aprovados).
- Gera dois relatórios ao final da execução:
  - `reports/report.json` — dados estruturados para integração ou histórico.
  - `reports/report.html` — painel visual pronto para abrir no navegador.
- Possui pipeline **GitHub Actions** (`.github/workflows/ci.yml`) para validação de sintaxe a cada push/PR.

---

## Tecnologias

- **Node.js** (>= 18)
- **Puppeteer**
- **JavaScript (CommonJS)**
- **GitHub Actions**

---

## Estrutura do projeto

```text
puppeteer-qa-automation/
├── .github/
│   └── workflows/
│       └── ci.yml          # Validação de sintaxe no GitHub Actions
├── src/
│   ├── config.js           # Variáveis de ambiente e diretórios
│   ├── scenarios.js        # Cenários de teste parametrizados
│   ├── reporter.js         # Geração de relatórios JSON e HTML
│   └── index.js            # Orquestrador da execução com Puppeteer
├── .env.example            # Exemplo de configuração
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

---

## Como executar localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/TonMoreira/puppeteer-qa-automation.git
   cd puppeteer-qa-automation
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute em modo headless (padrão):**
   ```bash
   npm start
   ```

4. **Execute vendo o navegador aberto:**
   ```bash
   npm run start:visible
   ```

5. **Abra o relatório gerado:**
   ```text
   reports/report.html
   ```

---

## Configurações opcionais

Você pode ajustar o comportamento via variáveis de ambiente (veja `.env.example`):

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `BASE_URL` | `https://the-internet.herokuapp.com/login` | URL alvo da automação |
| `HEADLESS` | `true` | Executa sem interface gráfica quando `true` |
| `TIMEOUT_MS` | `15000` | Tempo limite padrão por ação/seletor |
| `CAPTURE_SUCCESS_SCREENSHOT` | `false` | Se `true`, também salva print dos cenários aprovados |

---

## Autor

**Ewerton Moreira**  
- LinkedIn: [linkedin.com/in/ewerton-moreira89](https://www.linkedin.com/in/ewerton-moreira89/)  
- GitHub: [github.com/TonMoreira](https://github.com/TonMoreira)  
- Instagram: [@ewerrtonmoreira](https://instagram.com/ewerrtonmoreira)
