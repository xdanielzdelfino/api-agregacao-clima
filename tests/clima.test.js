const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

describe('GET /api/v1/clima/:nome_cidade', () => {
  it('retorna dados climaticos para cidade valida', async () => {
    const response = await request(app).get('/api/v1/clima/Fortaleza');

    assert.equal(response.status, 200);
    assert.equal(response.body.nome, 'Fortaleza');
    assert.equal(response.body.estado, 'CE');
    assert.ok(response.body.clima);
    assert.ok(typeof response.body.clima.temperatura_min === 'number');
    assert.ok(typeof response.body.clima.temperatura_max === 'number');
    assert.ok(response.body.clima.condicao);
    assert.equal(response.body.clima.unidades.temperatura, '°C');
    assert.ok(response.body.consultado_em);
  });

  it('retorna 404 quando a cidade nao e encontrada', async () => {
    const response = await request(app).get(
      '/api/v1/clima/CidadeInexistenteXYZ999'
    );

    assert.equal(response.status, 404);
    assert.equal(response.body.erro, true);
    assert.equal(response.body.codigo, 'CIDADE_NAO_ENCONTRADA');
    assert.equal(response.body.nome_informado, 'CidadeInexistenteXYZ999');
  });

  it('retorna 400 para nome invalido', async () => {
    const response = await request(app).get('/api/v1/clima/X');

    assert.equal(response.status, 400);
    assert.equal(response.body.erro, true);
    assert.equal(response.body.codigo, 'NOME_INVALIDO');
  });
});
