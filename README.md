# 🗼 Torreta 3D — Pipeline de Transformaciones

> POC interactivo de Álgebra Lineal: visualiza la composición **M = T · Rᵧ · S** que transforma una torreta del **Model Space** al **World Space**, con matrices renderizadas en vivo, animación paso a paso y verificación de isomorfismo.

[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r169-000?logo=three.js&logoColor=white)](https://threejs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-multi--stage-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

---

## 📑 Tabla de contenidos

- [Demo y Capturas](#-demo-y-capturas)
- [Tecnologías](#-tecnologías)
- [Arquitectura del proyecto](#-arquitectura-del-proyecto)
- [Despliegue con Docker](#-despliegue-con-docker)
- [Demo desde celular (ngrok)](#-demo-desde-celular-ngrok)
- [Desarrollo local](#-desarrollo-local)
- [Verificación matemática](#-verificación-matemática)
- [Buenas prácticas aplicadas](#-buenas-prácticas-aplicadas)

---

## 🎬 Demo y Capturas

> Las capturas viven en [`docs/screenshots/`](./docs/screenshots). Reemplazá las imágenes con tus propias capturas conservando los nombres para no romper los enlaces.

### Vista general
![Overview de la app](./docs/screenshots/01-overview.png)

### Pipeline de transformación animado
![Pipeline S → R → T](./docs/screenshots/02-pipeline.png)

> **Espacio para más capturas:**
> - `docs/screenshots/03-matrices.png` — panel de matrices `S`, `Rᵧ`, `T`, `M`, `M⁻¹`
> - `docs/screenshots/04-vertices.png` — tabla `local → mundo → vuelta`
> - `docs/screenshots/05-mobile.png` — vista responsive en móvil
> - `docs/screenshots/06-docker-up.png` — salida de `docker compose ps`

---

## 🛠 Tecnologías

| Capa            | Tecnología                              | Por qué                                              |
| --------------- | --------------------------------------- | ---------------------------------------------------- |
| Build / dev     | **Vite 5**                              | HMR instantáneo y bundle optimizado                  |
| UI              | **React 18 + TypeScript 5**             | Tipado fuerte para matrices y vectores               |
| 3D              | **Three.js + @react-three/fiber + drei**| Canvas declarativo, OrbitControls, helpers de cámara |
| Estado          | **Zustand**                             | Store minimalista, sin boilerplate                   |
| Estilos         | **Tailwind CSS 3 + PostCSS**            | Utility-first, responsive sin CSS custom             |
| Matemática      | **KaTeX**                               | Render LaTeX de matrices en tiempo real              |
| Contenedor      | **Docker multi-stage** (node → nginx)   | Imagen final ~25 MB, sólo estáticos                  |
| Servidor static | **Nginx alpine**                        | Gzip + cache headers + SPA fallback                  |

---

## 🏗 Arquitectura del proyecto

```
torreta-3d/
├── docs/
│   └── screenshots/        # Capturas para README y presentaciones
├── src/
│   ├── lib/
│   │   ├── matrix.ts       # mat4 column-major: scale, rotY, translate, multiply, inverse, det
│   │   └── turret.ts       # 6 vértices, aristas y triángulos del enunciado
│   ├── store.ts            # zustand: parámetros + buildMatrices + animación
│   ├── components/
│   │   ├── Scene3D.tsx     # Canvas r3f con torreta, ejes, grid, OrbitControls
│   │   ├── Turret.tsx      # malla + wireframe transformados por M
│   │   ├── ControlsPanel.tsx
│   │   ├── MatrixView.tsx  # render KaTeX de una matriz 4x4
│   │   ├── MatricesPanel.tsx
│   │   ├── VerticesTable.tsx
│   │   ├── IsomorphismBadge.tsx
│   │   └── Tabs.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── context.md              # enunciado original del ejercicio
├── Dockerfile              # multi-stage: node:20-alpine → nginx:alpine
├── docker-compose.yml
├── nginx.conf              # gzip + cache + SPA fallback
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🐳 Despliegue con Docker

El `Dockerfile` usa un build **multi-stage** para que la imagen final contenga sólo los estáticos servidos por nginx:

```dockerfile
# Stage 1: build con Node
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# Stage 2: runtime con nginx
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

### Pasos

```bash
# 1. Build + run
docker compose up --build -d

# 2. Verificar
docker compose ps
curl -I http://localhost:8080

# 3. Logs
docker compose logs -f app

# 4. Detener
docker compose down
```

Abrir [http://localhost:8080](http://localhost:8080).

---

## 📱 Demo desde celular (ngrok)

```bash
ngrok http 8080
```

Compartí el link `https://xxx.ngrok-free.app` que devuelve ngrok. La app es responsive: en móvil el canvas 3D queda arriba (touch / pinch / orbit) y los tabs **Controles · Matrices · Vértices** abajo.

---

## 💻 Desarrollo local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview  # sirve dist/ en :4173
```

---

## 🧮 Verificación matemática

Con `s = 1.5`, `θ = 45°`, `t = (3, 0, -2)`:

| Vértice | Local       | M·v esperado          |
| ------- | ----------- | --------------------- |
| v₁      | (1, 0, 1)   | (5.1214, 0, -2)       |
| v₂      | (-1, 0, 1)  | (3, 0, 0.1214)        |
| v₃      | (-1, 0, -1) | (0.8786, 0, -2)       |
| v₄      | (1, 0, -1)  | (3, 0, -4.1214)       |
| v₅      | (0, 2, 0)   | (3, 3, -2)            |
| v₆      | (0, 1, 0)   | (3, 1.5, -2)          |

`det(M₃ₓ₃) = 3.375` → la transformación es **isomorfismo**.
La columna `M⁻¹·(M·v)` en la tabla de Vértices coincide con la columna Local.

---

## ✅ Buenas prácticas aplicadas

- **Multi-stage Docker build** — imagen final sin Node ni `node_modules`.
- **`.dockerignore` y `.gitignore`** — evitan filtrar `node_modules`, `dist`, claves o capturas pesadas al contexto.
- **TypeScript estricto** — el álgebra lineal se modela con tipos (`Mat4`, `Vec3`).
- **Estado mínimo (Zustand)** — sin Redux ni boilerplate de context providers.
- **Nginx con gzip + cache headers + SPA fallback** — listo para producción.
- **Documentación viva** — `context.md` (enunciado), `README.md` (POC), `docs/screenshots/` (evidencia visual).
- **Verificación matemática reproducible** — tabla de vértices esperados en el README.
- **Responsive-first** — funciona en desktop y móvil sin código extra.

---

## 📄 Licencia

POC educativo — uso libre con atribución.
