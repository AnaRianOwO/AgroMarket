# AgroMarket: pruebas y base de datos local

Guía paso a paso de lo que se agregó sobre el frontend (rama de Anibal).

## 1. Cómo ejecutar todo

```bash
npm install                # instala las dependencias (una sola vez)
npm run dev                # abre la aplicación en http://localhost:5173

npm run test:run           # pruebas unitarias, de componentes y de integración
npm run coverage           # las mismas pruebas + reporte de cobertura (carpeta coverage/)
npm run test:e2e           # pruebas E2E en Google Chrome (reporte en playwright-report/)
npm run test:e2e:ui        # pruebas E2E con ventana visual, para ver cada paso
npm run test:todo          # todo junto: cobertura + E2E
```

Las pruebas E2E usan el Google Chrome que ya está instalado en el computador,
por eso no hay que descargar otro navegador.

## 2. La base de datos

No hay servidor. Como en la clase, los datos se guardan en el navegador con
`localStorage`, y por eso funciona igual cuando la aplicación se despliega en
Vercel, Render o GitHub Pages.

### Las tres "tablas"

| Tabla (clave en localStorage) | Qué guarda | Datos iniciales |
|---|---|---|
| `agromarket:productos` | id, nombre, productor, precio, unidad, disponible, categoría, descripción | `src/data/productos.ts` (25) |
| `agromarket:pedidos` | id, comprador, productoId, cantidad, fecha, estado | `src/data/pedidos.ts` (17) |
| `agromarket:usuarios` | nombre, apellido, correo, contraseña, rol | `src/data/usuarios.ts` (2) |

La relación entre tablas es `pedidos.productoId → productos.id`.

Para verlas: en Chrome, F12 → pestaña **Application** → **Local Storage** →
`http://localhost:5173`. Una tabla aparece cuando se guarda algo por primera vez;
mientras tanto la aplicación usa los datos iniciales.

### Las capas (de abajo hacia arriba)

```
Página (PublicarProducto, DetalleProducto, CrearCuenta...)
   │  usa
   ▼
Hook de cada tabla (useProductos, usePedidos, useUsuarios)   ← reglas: ids, fecha, estado, correo repetido
   │  usa
   ▼
useAlmacenamiento                                             ← como useState, pero guarda en la base de datos
   │  usa
   ▼
services/baseDatos.ts (leerTabla, guardarTabla...)            ← el único archivo que toca localStorage
```

| Archivo | Para qué sirve |
|---|---|
| `src/services/baseDatos.ts` | Lee y guarda "con cuidado": si la tabla no existe o está dañada devuelve los datos iniciales, y si el navegador no deja guardar no rompe la aplicación. |
| `src/hooks/useAlmacenamiento.ts` | El hook de almacenamiento de la clase: lee al abrir la página y guarda cada vez que cambia. |
| `src/hooks/useProductos.ts` | `productos` y `crearProducto` (asigna el id siguiente y lo deja de primero). |
| `src/hooks/usePedidos.ts` | `pedidos` y `crearPedido` (id, fecha de hoy y estado `pendiente`). |
| `src/hooks/useUsuarios.ts` | `buscarUsuario` (inicio de sesión) y `registrarUsuario` (rechaza correos repetidos). |

### Qué cambió en las páginas

| Página | Antes | Ahora |
|---|---|---|
| Publicar producto | Se perdía al recargar | Queda guardado y aparece en el catálogo y en el panel |
| Detalle de producto | "Solicitar" solo mostraba un mensaje | Crea un pedido pendiente que aparece en *Mis pedidos* y en el panel del vendedor |
| Crear cuenta | El formulario no hacía nada | Guarda la cuenta, avisa si el correo ya existe y lleva a iniciar sesión |
| Iniciar sesión | Solo los 2 usuarios de prueba | También las cuentas creadas |
| Inicio, Explorar, Mis pedidos, Panel vendedor | Leían `src/data` | Leen la base de datos |

Si algún día hay un backend real, solo cambia `services/baseDatos.ts` (por
peticiones GET/POST a la API): las páginas y los hooks quedan igual.

## 3. Los cuatro tipos de prueba

| Tipo | Qué comprueba | Dónde está | Herramienta | Cantidad |
|---|---|---|---|---|
| **Unitarias** | Una función sola, sin pantalla | `src/utils/*.test.ts`, `src/services/*.test.ts`, `src/hooks/*.test.ts` | Vitest | 38 |
| **De componentes** | Un componente o una página dibujada, con clics y escritura | `src/components/*.test.tsx`, `src/pages/*.test.tsx`, `src/App.test.tsx` | Vitest + Testing Library | 96 |
| **De integración** | Varias páginas reales + hooks + base de datos trabajando juntas | `src/App.integracion.test.tsx` | Vitest + Testing Library | 7 |
| **E2E** | La aplicación completa en un navegador real, como la usa una persona | `e2e/*.spec.ts` | Playwright | 12 escenarios × 2 pantallas = 24 |

### Ejemplo de cada una

**Unitaria** — `src/services/baseDatos.test.ts`: llama una función y revisa lo que devuelve.

```ts
it('empieza en 1 cuando la tabla esta vacia', () => {
    expect(siguienteId([])).toBe(1)
})
```

**De componente** — `src/pages/CrearCuenta.test.tsx`: dibuja la página, la usa como un usuario y revisa la pantalla.

```ts
it('avisa si el correo ya tiene cuenta y no guarda nada', async () => {
    renderConRuta(<CrearCuenta/>, '/crear-cuenta')
    await llenarFormulario('comprador@gmail.com')
    expect(screen.getByRole('alert')).toHaveTextContent('Ya existe una cuenta con ese correo.')
})
```

**De integración** — `src/App.integracion.test.tsx`: el comprador solicita un producto en una página y se comprueba que aparece en otra.

**E2E** — `e2e/base-de-datos.spec.ts`: Chrome abre la aplicación, el vendedor inicia sesión, publica un producto, se recarga la página y el producto sigue en el catálogo.

Las E2E se ejecutan en dos tamaños de pantalla: **escritorio** y **celular** (Pixel 7),
para comprobar también el menú de hamburguesa.

### Cómo se mantienen independientes

- `src/test/setup.ts` limpia la pantalla y la base de datos después de cada prueba.
- En las E2E cada prueba abre un navegador limpio, con la base de datos en sus datos iniciales.

## 4. Resultados

Ejecutado el 13 de diciembre de 2026.

| Conjunto | Resultado |
|---|---|
| Unitarias, de componentes e integración (`npm run test:run`) | **141 de 141** pruebas pasan, en 30 archivos |
| E2E (`npm run test:e2e`) | **24 de 24** pasan (12 en escritorio + 12 en celular) |
| Revisión de tipos y compilación (`npm run build`) | Sin errores |

Cobertura (`npm run coverage`); el mínimo exigido en `vite.config.ts` es 85 %:

| Medida | Cobertura |
|---|---|
| Sentencias | 99,48 % (193 de 194) |
| Ramas | 96,96 % (64 de 66) |
| Funciones | 100 % (84 de 84) |
| Líneas | 100 % (175 de 175) |

Las dos ramas sin cubrir son casos defensivos en `PanelVendedor.tsx` (línea 63) y
`PublicarProducto.tsx` (línea 109).

## 5. Limitaciones conocidas

- Los datos viven en un solo navegador: otro computador u otro navegador ven los datos iniciales.
- Las contraseñas quedan en texto plano en `localStorage`. Sirve para la práctica, no para una aplicación real.
- No hay sesión: *Mis pedidos* y el panel del vendedor siguen mostrando al comprador y a la productora de prueba (`src/data/usuarios.ts`), aunque se entre con una cuenta nueva.
- El botón "Revisar" del panel del vendedor todavía no acepta ni rechaza pedidos.
