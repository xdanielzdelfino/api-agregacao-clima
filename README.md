# API de Agregação de Dados Climáticos e Geográficos

Trabalho da disciplina **Técnicas de Integração de Sistemas (N703)** — API REST que integra a [BrasilAPI](https://brasilapi.com.br) (IBGE e CPTEC) para consultar cidades e clima a partir do nome da cidade ou da sigla do estado.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação

```bash
git clone https://github.com/xdanielzdelfino/api-agregacao-clima.git
cd api-agregacao-clima
npm install
```

## Execução

```bash
npm start
```

A API ficará disponível em `http://localhost:3000`.

Com o servidor rodando, abra no navegador ou no Postman:

- http://localhost:3000/api/v1/health
- http://localhost:3000/api/v1/clima/Fortaleza
- http://localhost:3000/api/v1/cidades/CE?limite=5

Modo desenvolvimento (reinicia ao salvar):

```bash
npm run dev
```

## Testes

```bash
npm test
```

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/v1/health` | Verifica se a API está funcionando |
| GET | `/api/v1/clima/{nome_cidade}` | Clima e dados da cidade |
| GET | `/api/v1/cidades/{sigla_uf}?limite=10` | Lista cidades de um estado |

### Exemplos

```bash
curl http://localhost:3000/api/v1/health
curl http://localhost:3000/api/v1/clima/Fortaleza
curl "http://localhost:3000/api/v1/cidades/CE?limite=5"
```

## Integração com APIs externas

1. **CPTEC (BrasilAPI)** — busca a cidade pelo nome e obtém a previsão do tempo
2. **IBGE (BrasilAPI)** — lista municípios por sigla de UF

## Estrutura do projeto

```
├── README.md
├── INTEGRANTES.md
├── src/
├── tests/
└── docs/postman_collection.json
```

## Equipe

Consulte o arquivo `INTEGRANTES.md`.
