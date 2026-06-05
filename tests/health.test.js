const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

describe('GET /api/v1/health', () => {
  it('retorna status healthy ou degraded com versao', async () => {
    const response = await request(app).get('/api/v1/health');

    assert.equal(response.status, 200);
    assert.ok(['healthy', 'degraded'].includes(response.body.status));
    assert.equal(response.body.versao, '1.0.0');
    assert.ok(response.body.timestamp);
  });
});
