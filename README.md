# Andreu Creates — Portfolio + API de mensajes

Portfolio personal en React + TypeScript + Vite, con un servidor Express en
`server/` que expone una API REST para los mensajes del formulario de contacto
y la autenticación del administrador.

## Estructura

```
.
├── src/                  # Frontend React
│   ├── models/           # Modelo Mensaje del frontend
│   ├── services/         # Cliente HTTP, auth y mensajes
│   └── screens/          # Vistas (incluye Buzón y SignIn)
└── server/               # Backend Express (MVC)
    ├── src/
    │   ├── config/       # Entorno y conexión libSQL/Turso
    │   ├── controllers/  # Controladores de auth y mensajes
    │   ├── middlewares/  # JWT, errores y 404
    │   ├── models/       # Acceso a datos (Mensaje, Usuario)
    │   ├── routes/       # Definición de rutas /api
    │   └── seed/         # Esquema e inserción del admin
    └── .env.example
```

## Requisitos

- Node.js 20 o superior
- Una base de datos Turso (o un archivo local de libSQL para desarrollo)

## Puesta en marcha

1. Instala dependencias del frontend y del servidor:

   ```bash
   npm install
   npm --prefix server install
   ```

2. Crea los archivos de entorno:

   ```bash
   cp server/.env.example server/.env
   cp .env.example .env
   ```

   En `server/.env` configura `JWT_SECRET`, `ADMIN_EMAIL` y `ADMIN_PASSWORD`.
   En `.env` configura `VITE_API_URL` (por defecto `http://localhost:3001`).

3. Inicializa el esquema y crea el administrador:

   ```bash
   npm run db:init
   npm run seed:admin
   ```

4. Arranca frontend y backend a la vez:

   ```bash
   npm run dev
   ```

   - Frontend: `http://localhost:5173`
   - API: `http://localhost:3001`

## Turso

El servidor usa `@libsql/client`, así que funciona igual con un archivo local
que con Turso Cloud. Para desarrollo puedes dejar:

```env
TURSO_DATABASE_URL=file:data/local.db
```

### Crear la base de datos en Turso Cloud

**Opción A — panel web (recomendada en Windows):**

1. Entra en <https://turso.tech> e inicia sesión.
2. Crea una base de datos (por ejemplo, `andreucreates`).
3. Copia la URL `libsql://...` y genera un token de acceso.
4. Pon ambos valores en `server/.env`:

   ```env
   TURSO_DATABASE_URL=libsql://tu-base-de-datos.turso.io
   TURSO_AUTH_TOKEN=tu-token
   ```

**Opción B — CLI (requiere WSL en Windows):**

```bash
wsl
curl -sSfL https://get.tur.so/install.sh | bash
turso auth signup
turso db create andreucreates
turso db show andreucreates --url
turso db tokens create andreucreates
```

Después de cambiar las variables, vuelve a ejecutar:

```bash
npm run db:init
npm run seed:admin
```

## API

Base: `http://localhost:3001/api`

| Método | Ruta | Autenticación | Descripción |
| --- | --- | --- | --- |
| `GET` | `/health` | No | Estado del servidor |
| `POST` | `/auth/login` | No | Login; devuelve un JWT |
| `GET` | `/auth/me` | JWT | Usuario de la sesión |
| `POST` | `/mensajes` | No | Crear un mensaje (formulario público) |
| `GET` | `/mensajes` | JWT admin | Listar mensajes |
| `GET` | `/mensajes/:id` | JWT admin | Obtener un mensaje |
| `PUT` | `/mensajes/:id` | JWT admin | Actualizar todos los campos |
| `PATCH` | `/mensajes/:id` | JWT admin | Actualizar campos sueltos |
| `DELETE` | `/mensajes/:id` | JWT admin | Eliminar un mensaje |

Las rutas protegidas esperan la cabecera:

```
Authorization: Bearer <token>
```

Respuesta habitual:

```json
{ "ok": true, "data": { } }
```

Error:

```json
{ "ok": false, "error": "Mensaje no encontrado." }
```

## Autenticación

- Solo existe el rol `admin`; no hay registro público.
- La contraseña se guarda hasheada con bcrypt (nunca en texto plano).
- El login devuelve un JWT firmado con `JWT_SECRET` y caducidad
  `JWT_EXPIRES_IN` (8 horas por defecto).
- El frontend guarda el token en `localStorage` y lo envía en cada petición.
- Para cambiar la contraseña del admin: actualiza `ADMIN_PASSWORD` en
  `server/.env` y vuelve a ejecutar `npm run seed:admin`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Frontend + backend con recarga |
| `npm run dev:client` | Solo Vite |
| `npm run dev:server` | Solo Express |
| `npm run build` | Build de producción del frontend |
| `npm run db:init` | Crea/verifica las tablas |
| `npm run seed:admin` | Crea o actualiza el administrador |
