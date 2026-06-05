const express = require('express');
const { verificarDisponibilidade } = require('../services/brasilApi');
const { timestampIso } = require('../utils/formatters');

const router = express.Router();
const VERSAO = '1.0.0';

router.get('/', async (_req, res) => {
  const servicoDisponivel = await verificarDisponibilidade();

  if (!servicoDisponivel) {
    return res.status(200).json({
      status: 'degraded',
      versao: VERSAO,
      timestamp: timestampIso(),
      motivo: 'Serviço externo indisponível',
    });
  }

  return res.status(200).json({
    status: 'healthy',
    versao: VERSAO,
    timestamp: timestampIso(),
  });
});

module.exports = router;
