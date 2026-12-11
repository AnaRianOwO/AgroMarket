import { TituloSeccion } from './TituloSeccion.tsx'
import { ListaProductos } from './ListaProductos.tsx'
import { productos } from '../data/productos.ts'

export function Productos() {
    return (
        <section className = "productos">
            <TituloSeccion
                etiqueta = "Selección local"
                titulo = "Lo mejor de nuestra tierra"
                descripcion = "Productos publicados por productores de la región."
            />
            <ListaProductos productos = {productos}/>
        </section>
    )
}
