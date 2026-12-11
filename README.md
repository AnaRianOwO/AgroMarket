# AgroMarket – Plataforma de Productos Agrícolas Locales

MVP académico para conectar compradores con productores agrícolas locales. Incluye catálogo, registro e inicio de sesión, publicación y administración de productos, creación de pedidos y gestión de pedidos por parte del productor.

## Alcance del MVP
- Roles: comprador y productor.
- Catálogo público con búsqueda y filtro por categoría.
- Registro e inicio de sesión.
- Productores: crear, editar y eliminar productos.
- Compradores: crear pedidos y consultar sus pedidos.
- Productores: aceptar o rechazar solicitudes.
- Persistencia local en archivos JSON del backend.

**Fuera del alcance:** pasarela de pagos y servicio de domicilios. El pago se acuerda directamente entre comprador y productor, tal como se definió para el MVP.

## Tecnologías
- Frontend: React + Vite.
- Backend: Node.js + Express.
- Persistencia: archivos JSON.
- Comunicación: API REST mediante `fetch`.

## Requisitos
Node.js 18 o superior y npm.

## Instalación
Desde la carpeta raíz del repositorio:

```bash
npm install
npm run install:all
```

## Ejecución
En la carpeta raíz:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:4000
- Estado API: http://localhost:4000/api/health

## Datos de prueba
Al iniciar el servidor se crean automáticamente datos de ejemplo si los archivos JSON están vacíos:
- Productor: `productor@agromarket.local` / `Agro1234`
- Comprador: `comprador@agromarket.local` / `Agro1234`

Crea tus propios usuarios desde el formulario de registro. Las contraseñas se guardan como hash con salt usando `scrypt`.

## Estructura
```text
AgroMarket/
├── backend/
│   ├── data/                 # JSON persistidos
│   ├── src/
│   │   ├── server.js
│   │   ├── store.js
│   │   └── security.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── docs/
│   ├── UX.md
│   ├── user-flow-comprador.mmd
│   └── user-flow-productor.mmd
└── README.md
```

## API principal
| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/health` | Estado de la API |
| GET | `/api/products` | Catálogo y filtros |
| POST | `/api/auth/register` | Registro |
| POST | `/api/auth/login` | Inicio de sesión |
| POST | `/api/products` | Crear producto (productor) |
| PUT | `/api/products/:id` | Editar producto (productor) |
| DELETE | `/api/products/:id` | Eliminar producto (productor) |
| POST | `/api/orders` | Crear pedido (comprador) |
| GET | `/api/orders/mine` | Pedidos del usuario |
| PATCH | `/api/orders/:id/status` | Aceptar/rechazar (productor) |

## Subir a GitHub
1. Crea un repositorio nuevo llamado `AgroMarket`.
2. Descomprime esta carpeta en tu computador.
3. Abre la carpeta `AgroMarket` en Visual Studio Code.
4. Abre la terminal y ejecuta:

```bash
git init
git add .
git commit -m "Construcción inicial del MVP AgroMarket"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/AgroMarket.git
git push -u origin main
```

Reemplaza `TU-USUARIO` por tu usuario de GitHub y usa la URL real del repositorio.

## Consideraciones académicas y de seguridad
Este es un prototipo funcional para desarrollo local y demostración. La autenticación usa tokens de demostración almacenados en memoria del servidor; al reiniciar el backend se invalidan. Antes de publicar en producción se debe incorporar una gestión de sesiones robusta, validación más estricta, HTTPS, control de intentos, copias de seguridad y una base de datos administrada. No publiques datos personales reales ni secretos en GitHub.
