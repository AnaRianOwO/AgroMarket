import { Link } from 'react-router'
import type { Producto } from '../types/producto.ts'
import { formatearPrecio, nombresUnidad } from '../utils/formato.ts'

type TarjetaProductoProps = {
    producto: Producto
}

export function TarjetaProducto({ producto }: TarjetaProductoProps) {
    return (
        <article className = "tarjeta-producto">
            <div className = "tarjeta-producto-imagen"></div>
            <div>
                <h3>{producto.nombre}</h3>
                <p className = "tarjeta-producto-productor">{producto.productor}</p>
                <p className = "tarjeta-producto-precio">
                    {formatearPrecio(producto.precio)} / {nombresUnidad[producto.unidad].corta}
                </p>
                {/* Lleva al detalle, ej. /productos/1 */}
                <Link to = {`/productos/${producto.id}`} className = "tarjeta-producto-enlace">
                    Ver producto <span aria-hidden = "true">→</span>
                </Link>
            </div>
        </article>
    )
}
