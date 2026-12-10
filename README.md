# Flowater Frontend

Interfaz web de Flowater, un monitor de consumo de agua IoT.

## Funciones principales

- Página de inicio con presentación del proyecto, equipo y contacto.
- Dashboard con flujo de agua en tiempo real (WebSocket).
- Flujo del día y estado de la tubería según las alertas pendientes.
- Gráficas de consumo por hora, por semana y por mes.
- Alertas emergentes en vivo e historial de notificaciones.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Flowbite React
- Chart.js
- React Router

## Requisitos

- Node.js 20.19+ o 22.13+ y npm.
- Backend de Flowater (repositorio aparte en [FlowaterMX](https://github.com/FlowaterMX)) corriendo en `localhost:3000`.

## Instalación

```bash
npm install
npm run dev
```

## Scripts

| Comando           | Descripción                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Servidor de desarrollo              |
| `npm run build`   | Verificación de tipos y compilación |
| `npm run lint`    | Análisis con ESLint                 |
| `npm run preview` | Vista previa de la compilación      |
