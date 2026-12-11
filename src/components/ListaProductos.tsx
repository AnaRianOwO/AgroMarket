import { TarjetaProducto } from './TarjetaProducto.tsx'
import type { Producto } from '../types/producto.ts'

/* Cuadricula de tarjetas, recibe los productos que debe mostrar */
type ListaProductosProps = {
    productos: Producto[]
}

export function ListaProductos({ productos }: ListaProductosProps) {
    return (
        <div className = "lista-productos">
            {productos.map((producto) => (
                <TarjetaProducto key = {producto.id} producto = {producto}/>
            ))}
        </div>
    )
}
