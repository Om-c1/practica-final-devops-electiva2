# Práctica Final DevOps — Electiva 2

Esta es una aplicación web temática **"Hola Mundo"** desarrollada en **Node.js (Express)** con pruebas unitarias automatizadas, empaquetada en **Docker** e integrada con un flujo completo de **Integración y Despliegue Continuo (CI/CD)** mediante **GitHub Actions**, **Docker Hub** y **Render**.

---

## URLs del proyecto.

* **Aplicación en producción en Render:** https://practica-final-devops-latest-4pym.onrender.com/
* **Imagen pública en Docker Hub:** https://hub.docker.com/r/theomc1/practica-final-devops/tags
* **Repositorio en GitHub:** https://github.com/Om-c1/practica-final-devops-electiva2
* **Endpoint de salud (Healthcheck):** https://practica-final-devops-latest-4pym.onrender.com/health

---

## Arquitectura del flujo CI/CD.

Cada `git push` a la rama `main` dispara automáticamente el workflow definido en `.github/workflows/ci-cd.yml`:

```text
git push (main)
      │
      ▼
[1. Job: test]
  ├── Instalar dependencias (npm ci)
  └── Ejecutar pruebas unitarias (Jest + Supertest)
      │  (Si falla alguna prueba, el pipeline se detiene)
      ▼
[2. Job: build_and_deploy]
  ├── Iniciar sesión en Docker Hub (Secrets)
  ├── Construir y subir imagen (:latest) a Docker Hub
  └── Disparar despliegue automático en Render (API REST)
```

---

## Estructura del repositorio.

```text
practica-final-devops/
├── .github/
│   └── workflows/
│       └── ci-cd.yml      # Pipeline de CI/CD con GitHub Actions
├── app.js                 # Aplicación web Express (rutas / y /health)
├── server.js              # Punto de entrada del servidor HTTP
├── app.test.js            # Pruebas unitarias con Jest y Supertest
├── package.json           # Dependencias y scripts de ejecución/pruebas
├── Dockerfile             # Definición de imagen Docker (node:22-alpine)
├── .dockerignore          # Archivos excluidos del contexto de Docker
├── .gitignore             # Archivos ignorados por Git
└── README.md              # Documentación del proyecto
```
---

## Secrets configurados en GitHub Actions.

Para mantener las credenciales seguras sin exponerlas en el código, el workflow utiliza los siguientes **Repository Secrets**:

| Secret | Descripción |
| :--- | :--- |
| `DOCKER_USERNAME` | Usuario (Docker ID) de Docker Hub |
| `DOCKER_PASSWORD` | Personal Access Token de Docker Hub con permisos *Read & Write* |
| `RENDER_API_KEY` | Clave de API de Render para autorizar despliegues |
| `RENDER_SERVICE_ID` | Identificador del servicio web en Render (`srv-...`) |

---

## Materia.
**Electiva 2 — DevOps** · Práctica Final de Integración y Despliegue Continuo (CI/CD).