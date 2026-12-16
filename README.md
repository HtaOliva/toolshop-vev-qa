# Verificação e Validação — Practice Software Testing (Toolshop)

Trabalho de recuperação da disciplina de Verificação e Validação (ADS, Senac PE).
Avaliação de qualidade da plataforma de e-commerce **Toolshop**, desde o planejamento até a automação de testes.

- Aplicação: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com/api/documentation (OpenAPI 5.0.0)
- Funcionalidades avaliadas: **Busca e filtro de produtos**, **Carrinho e checkout** (jornada de compra) e **Login do cliente**

## Estrutura do repositório

```
.
├── README.md
├── documento/                 # Documento com análise, plano, casos, defeitos, métricas e parecer (PDF/DOCX exportado)
├── evidencias/                # Prints e logs das execuções manuais e exploratórias
├── postman/
│   ├── Toolshop_API.postman_collection.json
│   └── Toolshop_Publico.postman_environment.json
└── cypress-toolshop/          # Projeto Cypress (testes E2E de interface)
    ├── cypress.config.js
    ├── package.json
    └── cypress/
        ├── e2e/               # 01_busca, 02_carrinho, 03_login
        ├── fixtures/          # massa de dados (usuários e produtos)
        └── support/           # comandos customizados
```

## Como executar a automação de API (Postman)

1. Abra o Postman e clique em **Import**.
2. Importe `postman/Toolshop_API.postman_collection.json` e `postman/Toolshop_Publico.postman_environment.json`.
3. No canto superior direito, selecione o environment **Toolshop - Público**.
4. Clique com o botão direito na collection > **Run collection** (Collection Runner).
5. Mantenha a ordem das pastas e clique em **Run**.

Resultado esperado:
- Pastas **01 Autenticação**, **02 Catálogo** e **03 Carrinho**: todos os testes passam.
- Pasta **04 Regressão de defeitos abertos**: os dois testes **falham de propósito**, porque comprovam os defeitos DEF-01 e DEF-02. Quando os defeitos forem corrigidos, devem passar.

Alternativa pela linha de comando (Newman):

```bash
npm install -g newman newman-reporter-htmlextra
newman run postman/Toolshop_API.postman_collection.json \
  -e postman/Toolshop_Publico.postman_environment.json \
  -r cli,htmlextra --reporter-htmlextra-export evidencias/newman-report.html
```

Observação: os IDs de produto mudam quando o ambiente público é recriado; por isso a collection e o Cypress localizam os produtos pelo nome. O login usa o cliente de demonstração publicado na própria documentação da API. No ambiente público, outras pessoas podem bloquear essa conta por excesso de tentativas (HTTP 423); se isso acontecer, aguarde e execute de novo.

## Como executar a automação de interface (Cypress)

Pré-requisitos: Node.js 18+ e Google Chrome.

```bash
cd cypress-toolshop
npm install
npx cypress open        # modo interativo: escolha E2E Testing > Chrome > execute os specs
npm run cy:run          # modo headless no Chrome, gera vídeos em cypress/videos
```

No Windows, basta dar dois cliques em `cypress-toolshop/rodar-cypress.bat`: ele instala as dependências, baixa o Cypress (com cache em `C:\Users\Public\cypress-cache`, sem acentos no caminho) e grava o resultado em `resultado-cypress.txt`.

**Última execução (16/12/2026):** 8 de 8 cenários aprovados em 25 s, no Chrome 159 com Cypress 16.6.0 (`evidencias/CY01_resultado_cypress_8_de_8.txt` e vídeos em `evidencias/cypress-videos/`).

Cenários automatizados (8):

| Spec | Cenário | Tipo |
|---|---|---|
| 01_busca | CT-UI-01 Busca lista apenas produtos com o termo | Positivo |
| 01_busca | CT-UI-02 Busca sem resultados mostra mensagem | Negativo |
| 02_carrinho | CT-UI-03 Adiciona produto e calcula total | Positivo |
| 02_carrinho | CT-UI-04 Quantidade 0 é ajustada para 1 | Negativo / valor limite |
| 02_carrinho | CT-UI-05 Produto sem estoque não pode ser comprado | Negativo / regra de negócio |
| 03_login | CT-UI-06 Login exige e-mail e senha | Negativo |
| 03_login | CT-UI-07 Login recusa credenciais inválidas | Negativo |
| 03_login | CT-UI-08 Login válido abre Minha Conta | Positivo |

## Evidências

A pasta `evidencias/` contém os prints da execução manual (CT01 a CT08), dos defeitos (DEF01 a DEF03), da observação OBS01, do teste não funcional NF01 e os logs JSON das requisições capturadas.
Adicione nesta pasta os prints do Collection Runner e da execução do Cypress.

## Restrições respeitadas

- Nenhum teste de carga, estresse ou invasivo foi executado no ambiente público.
- A medição de desempenho foi leve: 5 requisições sequenciais por endpoint.

## Execução contínua (GitHub Actions)

A cada push, o workflow `.github/workflows/testes.yml` executa:

- **API - Postman (Newman):** roda a collection com o environment e publica o relatório HTML (artefato `relatorio-postman`) e um resumo na aba Summary.
- **Interface - Cypress:** só roda manualmente (Run workflow). O site responde **403 Forbidden** aos servidores do GitHub Actions (proteção contra robôs), então a execução válida do Cypress é a local, com `npm run cy:run`.

Para rodar de novo: aba **Actions** > **Testes automatizados** > **Run workflow**.
