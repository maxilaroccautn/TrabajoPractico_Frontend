# TP-Entrega1-FrontEnd

Aplicación web para la gestión de un gimnasio. Permite administrar miembros, instructores, clases, membresías, equipos y proveedores desde una interfaz moderna construida con React.

## ¿Qué hace?

- Gestiona altas, bajas y modificaciones de **miembros**, **instructores** y **clases**.
- Registra **membresías** y **tipos de membresía**.
- Controla **equipos** y **proveedores**.
- Incluye búsquedas, listados y formularios de registro para cada módulo.

## ¿Dónde se usa?

Proyecto front‑end desarrollado para la cátedra/entrega de la UTN. Corre en el navegador y consume servicios definidos en la carpeta de servicios.

## ¿Cómo funciona?

La aplicación está construida con **React** y se organiza por módulos dentro de [gym-app/src/components](gym-app/src/components). Cada módulo tiene:

- Un componente principal (por ejemplo, `Miembros`, `Clases`, `Instructores`).
- Vistas de **listado**, **búsqueda** y **registro**.
- Servicios HTTP en [gym-app/src/services](gym-app/src/services) para comunicar con la API.

## Requisitos

- Node.js 16+ (recomendado 18+)
- npm 8+ (o yarn/pnpm)

## Instalación

1. Abrir una terminal en la carpeta del proyecto.
2. Instalar dependencias:
	- `npm install`

## Uso

1. Iniciar el proyecto:
	- `npm start`
2. Abrir el navegador en http://localhost:3000

## Estructura principal

- [gym-app/src/components](gym-app/src/components): vistas y formularios
- [gym-app/src/services](gym-app/src/services): llamadas HTTP
- [gym-app/src/App.jsx](gym-app/src/App.jsx): rutas y layout
- [gym-app/src/config.js](gym-app/src/config.js): configuración general

## Scripts útiles

- `npm start`: desarrollo
- `npm test`: pruebas
- `npm run build`: build de producción

## Estado del proyecto

En desarrollo.
