const BASE_URL = 'https://brasilapi.com.br/api';

async function request(url) {
  const response = await fetch(url);

  if (response.status === 404) {
    return { ok: false, status: 404, data: null };
  }

  if (!response.ok) {
    const error = new Error(`Servico externo retornou status ${response.status}`);
    error.status = response.status;
    error.servico = url.includes('/cptec/') ? 'CPTEC' : 'IBGE';
    throw error;
  }

  return { ok: true, status: response.status, data: await response.json() };
}

async function buscarCidadesPorNome(nomeCidade) {
  const encoded = encodeURIComponent(nomeCidade);
  return request(`${BASE_URL}/cptec/v1/cidade/${encoded}`);
}

async function buscarPrevisaoClima(codigoCidade) {
  return request(`${BASE_URL}/cptec/v1/clima/previsao/${codigoCidade}`);
}

async function listarMunicipiosPorUf(siglaUf) {
  return request(`${BASE_URL}/ibge/municipios/v1/${siglaUf.toUpperCase()}`);
}

async function verificarDisponibilidade() {
  try {
    const response = await fetch(`${BASE_URL}/ibge/uf/v1`);
    return response.ok;
  } catch {
    return false;
  }
}

module.exports = {
  buscarCidadesPorNome,
  buscarPrevisaoClima,
  listarMunicipiosPorUf,
  verificarDisponibilidade,
};
