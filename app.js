const express = require('express');
const os = require('os');

const app = express();

app.get('/', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Práctica Final DevOps - Electiva2 | CI/CD</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          font-family: 'Segoe UI', system-ui, sans-serif;
          background: radial-gradient(circle at top left, #1e293b, #0f172a 60%, #020617);
          color: #f8fafc;
        }
        .card {
          width: 100%;
          max-width: 680px;
          background: rgba(30, 41, 59, 0.78);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 20px;
          padding: 40px 32px;
          text-align: center;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.55);
        }
        .badge {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: #34d399;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 20px;
        }
        h1 {
          font-size: 2.2rem;
          margin-bottom: 12px;
          background: linear-gradient(90deg, #38bdf8, #818cf8, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        p { color: #cbd5e1; line-height: 1.6; margin-bottom: 24px; }
        .pipeline {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 24px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .step {
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(56, 189, 248, 0.3);
          padding: 8px 12px;
          border-radius: 8px;
        }
        .footer {
          font-size: 0.8rem;
          color: #94a3b8;
          border-top: 1px solid rgba(148, 163, 184, 0.15);
          padding-top: 16px;
        }
      </style>
    </head>
    <body>
      <main class="card">
        <div class="badge">CI/CD Activo · Producción</div>
        <h1>¡Hola Mundo con DevOps CI/CD!</h1>
        <p>Aplicación web en Node.js con pruebas unitarias, Docker, GitHub Actions y despliegue automático en Render.</p>
        <div class="pipeline">
          <span class="step">GitHub</span>
          <span class="step">Jest Tests</span>
          <span class="step">Docker Hub</span>
          <span class="step">Render</span>
        </div>
        <footer class="footer">
          Práctica Final · De la Asignatura: Electiva 2 · DevOps
          Un saludo al maestro Elvys Cruz, ha sido un placer tenerlo de docente · Bendiciones!!!
        </footer>
      </main>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Hola Mundo y DevOps' });
});

module.exports = app;