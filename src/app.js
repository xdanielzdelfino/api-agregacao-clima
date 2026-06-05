const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/health');
const climaRoutes = require('./routes/clima');
const cidadesRoutes = require('./routes/cidades');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    mensagem: 'API de Agregacao de Dados Climaticos e Geograficos',
    versao: '1.0.0',
    endpoints: [
      'GET /api/v1/health',
      'GET /api/v1/clima/{nome_cidade}',
      'GET /api/v1/cidades/{sigla_uf}?limite=10',
    ],
  });
});

app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/clima', climaRoutes);
app.use('/api/v1/cidades', cidadesRoutes);

module.exports = app;
