import type { EstadoPedido } from '../types/pedido.ts'
import { nombresEstado } from '../utils/formato.ts'

type EtiquetaEstadoProps = {
    estado: EstadoPedido
}

export function EtiquetaEstado({ estado }: EtiquetaEstadoProps) {
    return (
        <span className = {`etiqueta-estado etiqueta-estado-${estado}`}>
            {nombresEstado[estado]}
        </span>
    )
}
