# Actualización de artefactos UX – AgroMarket

## 1. Propósito
Este documento actualiza el recorrido de comprador y productor para que corresponda al MVP funcional. Se conserva el enfoque definido en la Actividad 2: una plataforma que conecta productores agrícolas locales con compradores, facilita la consulta de productos y permite gestionar solicitudes de pedido.

## 2. Alcance funcional relacionado con UX
- RQF01: registro de usuario con rol comprador o productor.
- RQF02: inicio de sesión.
- RQF03: registro/publicación de producto.
- RQF04: búsqueda y filtrado del catálogo.
- RQF05: realización de pedido.
- RQF06: consulta de pedidos por el comprador.
- RQF07: gestión de pedidos por el productor.
- RQF08: gestión de productos por el productor.

El MVP no incluye pagos en línea ni domicilios. El pedido representa una solicitud que el productor acepta o rechaza; las condiciones de pago y entrega se acuerdan directamente entre las partes.

## 3. User Flow actualizado – Comprador
1. El comprador entra a la página principal.
2. Explora el catálogo público.
3. Busca por nombre o filtra por categoría.
4. Abre el detalle del producto y revisa precio y disponibilidad.
5. Si no ha iniciado sesión, se registra o ingresa como comprador.
6. Indica la cantidad solicitada.
7. El sistema valida que exista disponibilidad.
8. Envía la solicitud y muestra el estado inicial **Pendiente**.
9. El comprador ingresa a “Mis pedidos” (requiere autenticación) y consulta el estado: Pendiente, Aceptado o Rechazado.

## 4. User Flow actualizado – Productor
1. El productor ingresa o se registra seleccionando el rol Productor.
2. Accede a su panel.
3. Publica un producto con nombre, categoría, precio, cantidad, unidad y descripción.
4. Puede editar o eliminar sus publicaciones.
5. Consulta las solicitudes recibidas.
6. Revisa el pedido y decide aceptarlo o rechazarlo.
7. Si acepta, el sistema descuenta la cantidad del inventario y actualiza el estado.
8. El estado queda visible para el comprador.

## 5. Customer Journey Map – Comprador

| Etapa | Acción | Pensamiento/necesidad | Emoción posible | Punto de contacto | Oportunidad de mejora |
|---|---|---|---|---|---|
| Descubrimiento | Entra a AgroMarket | Quiere encontrar oferta local confiable | Curiosidad | Inicio | Explicar el propósito y mostrar productos |
| Exploración | Busca y filtra | Necesita comparar opciones, precio y disponibilidad | Interés | Catálogo | Búsqueda visible y categorías claras |
| Evaluación | Revisa detalle | Quiere saber cuánto cuesta y cuánto hay | Confianza si la información es clara | Detalle | Mostrar unidad, precio y existencias |
| Solicitud | Inicia sesión y envía cantidad | Quiere solicitar sin pasos confusos | Expectativa | Acceso y formulario de pedido | Validar cantidad y confirmar envío |
| Seguimiento | Consulta sus pedidos | Quiere saber si el productor respondió | Tranquilidad o incertidumbre | Mis pedidos | Mostrar estados Pendiente, Aceptado y Rechazado |

## 6. Customer Journey Map – Productor

| Etapa | Acción | Pensamiento/necesidad | Emoción posible | Punto de contacto | Oportunidad de mejora |
|---|---|---|---|---|---|
| Acceso | Se registra e ingresa | Quiere usar una herramienta sencilla | Expectativa | Registro/login | Formularios cortos y lenguaje claro |
| Publicación | Registra su cosecha | Necesita informar precio y cantidad | Concentración | Formulario de producto | Campos etiquetados y unidades comprensibles |
| Administración | Edita o elimina productos | Necesita mantener su oferta actualizada | Control | Panel de productos | Acciones visibles y confirmación al eliminar |
| Recepción | Revisa pedidos entrantes | Quiere identificar comprador y cantidad | Interés | Panel de pedidos | Resumen de cada solicitud |
| Decisión | Acepta o rechaza | Necesita responder y actualizar disponibilidad | Responsabilidad | Acciones de pedido | Confirmar el cambio de estado y descontar inventario al aceptar |

## 7. Criterios UX aplicados al MVP
- **Visibilidad del estado:** etiquetas para Disponible, Agotado, Pendiente, Aceptado y Rechazado.
- **Lenguaje claro:** términos cotidianos y unidades visibles.
- **Prevención de errores:** validación de campos obligatorios, precios/cantidades positivos y disponibilidad antes de solicitar.
- **Control del usuario:** edición y eliminación de productos propios; acciones explícitas para gestionar pedidos.
- **Consistencia:** botones, formularios, navegación y tarjetas con patrones visuales uniformes.
- **Accesibilidad básica:** contraste legible, etiquetas de formulario, controles claros y diseño adaptable a pantallas pequeñas.
- **Retroalimentación:** mensajes de confirmación y error para las acciones principales.

## 8. Correspondencia entre flujo y MVP
| Función | Comprador | Productor |
|---|---|---|
| Registro e inicio de sesión | Sí | Sí |
| Consultar catálogo y buscar | Sí | Sí, catálogo público |
| Publicar/editar/eliminar producto | No | Sí |
| Crear pedido | Sí | No |
| Consultar pedidos propios | Sí | Sí, pedidos recibidos |
| Aceptar/rechazar pedido | No | Sí |

## 9. Nota de validación
Estos artefactos describen el comportamiento implementado en este prototipo inicial. En una siguiente iteración se recomienda probar las tareas con compradores y productores, registrar dificultades observadas y actualizar los mapas con evidencia de uso real. No se deben presentar como resultados de pruebas nuevas si estas todavía no se han realizado.
