import { useAlmacenamiento } from './useAlmacenamiento.ts'
import { siguienteId } from '../services/baseDatos.ts'
import { pedidos as pedidosIniciales } from '../data/pedidos.ts'
import type { Pedido } from '../types/pedido.ts'
import { fechaDeHoy } from '../utils/formato.ts'

// Lo que elige el comprador: el id, la fecha y el estado los pone la base de datos.
export type PedidoNuevo = Pick<Pedido, 'comprador' | 'productoId' | 'cantidad'>

// Reune el estado y las acciones de la tabla "pedidos".
export function usePedidos() {
    const [pedidos, guardar] = useAlmacenamiento<Pedido>('pedidos', pedidosIniciales)

    function crearPedido(datos: PedidoNuevo) {
        const pedido: Pedido = {
            id: siguienteId(pedidos),
            ...datos,
            fecha: fechaDeHoy(),
            estado: 'pendiente',   // todo pedido nace pendiente hasta que el vendedor responda
        }
        guardar([pedido, ...pedidos])
        return pedido
    }

    return { pedidos, crearPedido }
}
