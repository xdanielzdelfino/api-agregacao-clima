const express = require('express');
const brasilApi = require('../services/brasilApi');
const { formatarNomeCidade, timestampIso } = require('../utils/formatters');

const router = express.Router();

function validarSiglaUf(siglaUf) {
  return /^[A-Za-z]{2}$/.test(siglaUf);
}

function parseLimite(valor) {
  const limite = valor === undefined ? 10 : Number(valor);

  if (!Number.isInteger(limite) || limite < 1 || limite > 100) {
    return 10;
  }

  return limite;
}

router.get('/:sigla_uf', async (req, res) => {
  const siglaUf = (req.params.sigla_uf || '').trim();

  if (!validarSiglaUf(siglaUf)) {
    return res.status(400).json({
      erro: true,
      codigo: 'SIGLA_UF_INVALIDA',
      mensagem: 'A sigla do estado deve conter exatamente 2 letras',
      sigla_uf_informada: siglaUf,
    });
  }

  const limite = parseLimite(req.query.limite);

  try {
    const resultado = await brasilApi.listarMunicipiosPorUf(siglaUf);

    if (!resultado.ok) {
      return res.status(404).json({
        erro: true,
        codigo: 'UF_NAO_ENCONTRADA',
        mensagem: 'Estado com a sigla informada não foi encontrado',
        sigla_uf_informada: siglaUf.toUpperCase(),
      });
    }

    const cidades = resultado.data.slice(0, limite).map((municipio) => ({
      nome: formatarNomeCidade(municipio.nome),
    }));

    return res.status(200).json({
      uf: siglaUf.toUpperCase(),
      quantidade_retornada: cidades.length,
      cidades,
      consultado_em: timestampIso(),
    });
  } catch {
    return res.status(503).json({
      erro: true,
      codigo: 'SERVICO_EXTERNO_INDISPONIVEL',
      mensagem:
        'Não foi possível obter dados do serviço externo. Tente novamente em alguns instantes',
      servico: 'IBGE',
    });
  }
});

module.exports = router;
