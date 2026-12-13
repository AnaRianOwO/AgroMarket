# Guía de entrega – Taller AgroMarket

## Punto 1. Conexión frontend/backend y persistencia
El frontend desarrollado con React consume la API REST implementada en Express mediante solicitudes HTTP (`fetch`). El backend valida la información y realiza operaciones de lectura/escritura en archivos JSON ubicados en `backend/data`. La solución permite registrar usuarios, autenticar, consultar productos, administrar publicaciones y crear/gestionar pedidos.

Para demostrarlo:
1. Ejecutar `npm run dev`.
2. Abrir `http://localhost:5173`.
3. Ingresar como comprador y crear un pedido.
4. Ingresar como productor y aceptar o rechazar el pedido.
5. Revisar los archivos JSON generados en `backend/data` para evidenciar persistencia.

## Punto 2. Artefactos UX
Los User Flow del comprador y productor se encuentran en `docs/user-flow-comprador.mmd` y `docs/user-flow-productor.mmd`. El Customer Journey Map de ambos perfiles, los criterios UX y la correspondencia con el MVP se documentan en `docs/UX.md`.

## Evidencias que debe capturar el estudiante
- Catálogo público con productos.
- Formulario de registro indicando el tipo de usuario.
- Panel del productor publicando un producto.
- Comprador enviando una solicitud.
- Productor gestionando el pedido.
- Comprador consultando el estado actualizado.

Las capturas deben corresponder a la ejecución real del proyecto. No se incluyen imágenes simuladas como si fueran pruebas realizadas.
