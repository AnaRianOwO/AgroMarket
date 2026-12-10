import {TarjetaProducto} from './TarjetaProducto.tsx'
import {productos} from '../data/productos.ts'

export function Productos() {
    return (
        <section className = "productos">
            <p className = "productos-etiqueta">Selección local</p>
            <h2>Lo mejor de nuestra tierra</h2>
            <p className = "productos-descripcion">Productos publicados por productores de la región.</p>
            <div className = "productos-lista">
                {productos.map((producto) => (
                    <TarjetaProducto
                        key = {producto.id}
                        nombre = {producto.nombre}
                        productor = {producto.productor}
                        precio = {producto.precio}
                    />
                ))}
            </div>
        </section>
    )
}
