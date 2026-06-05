const express = require('express');
const brasilApi = require('../services/brasilApi');
const { escolherCidade, timestampIso } = require('../utils/formatters');

const router = express.Router();

router.get('/:nome_cidade', async (req, res) => {
  const nomeCidade = decodeURIComponent(req.params.nome_cidade || '').trim();

  if (nomeCidade.length < 2) {
    return res.status(400).json({
      erro: true,
      codigo: 'NOME_INVALIDO',
      mensagem: 'O nome da cidade deve conter pelo menos 2 caracteres',
      nome_informado: nomeCidade,
    });
  }

  try {
    const resultadoCidade = await brasilApi.buscarCidadesPorNome(nomeCidade);

    if (!resultadoCidade.ok || !resultadoCidade.data?.length) {
      return res.status(404).json({
        erro: true,
        codigo: 'CIDADE_NAO_ENCONTRADA',
        mensagem: 'Nenhuma cidade encontrada com o nome informado',
        nome_informado: nomeCidade,
      });
    }

    const cidade = escolherCidade(resultadoCidade.data, nomeCidade);
    const resultadoClima = await brasilApi.buscarPrevisaoClima(cidade.id);

    if (!resultadoClima.ok || !resultadoClima.data?.clima?.length) {
      return res.status(503).json({
        erro: true,
        codigo: 'SERVICO_EXTERNO_INDISPONIVEL',
        mensagem:
          'Não foi possível obter dados do serviço externo. Tente novamente em alguns instantes',
        servico: 'CPTEC',
      });
    }

    const previsao = resultadoClima.data.clima[0];

    return res.status(200).json({
      nome: resultadoClima.data.cidade,
      estado: resultadoClima.data.estado,
      clima: {
        temperatura_min: previsao.min,
        temperatura_max: previsao.max,
        condicao: previsao.condicao_desc,
        unidades: {
          temperatura: '°C',
        },
      },
      consultado_em: timestampIso(),
    });
  } catch (error) {
    return res.status(503).json({
      erro: true,
      codigo: 'SERVICO_EXTERNO_INDISPONIVEL',
      mensagem:
        'Não foi possível obter dados do serviço externo. Tente novamente em alguns instantes',
      servico: error.servico || 'CPTEC',
    });
  }
});

module.exports = router;
