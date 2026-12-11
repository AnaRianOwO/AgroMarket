/* Tipos de los pedidos (solicitudes) de AgroMarket */

export type EstadoPedido = 'pendiente' | 'aceptado' | 'rechazado'

export type Pedido = {
    id: number
    comprador: string      // nombre completo de quien hizo el pedido
    productoId: number     // el id del producto que se solicito
    cantidad: number       // en la unidad del producto
    fecha: string          // formato "AAAA-MM-DD", ej. "2026-11-02"
    estado: EstadoPedido
}
