const request = require('supertest');
const app = require('./app');

describe('Pruebas unitarias de la aplicación web Hola Mundo', () => {
  test('GET / debe responder con código 200 y mostrar el saludo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('¡Hola Mundo con DevOps CI/CD!');
  });

  test('GET /health debe responder con estado ok en JSON', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok', message: 'Hola Mundo y DevOps' });
  });
});