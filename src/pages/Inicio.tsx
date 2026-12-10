import { Encabezado } from '../components/Encabezado.tsx'
import { Portada } from '../components/Portada.tsx'
import { Productos } from '../components/Productos.tsx'

export function Inicio() {
    return (
        <>
            <Encabezado/>
            <main className = "pagina">
                <Portada/>
                <Productos/>
            </main>
        </>
    )
}
