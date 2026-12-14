import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Encabezado } from '../components/Encabezado.tsx'
import { TituloSeccion } from '../components/TituloSeccion.tsx'
import { ListaProductos } from '../components/ListaProductos.tsx'
import { Botones } from '../components/Botones.tsx'
import { useProductos } from '../hooks/useProductos.ts'
import type { Categoria } from '../types/producto.ts'
import { nombresCategoria } from '../utils/formato.ts'
import '../styles/explorarProductos.css'

/* "Todos" + una opcion por cada categoria (los nombres vienen de utils/formato.ts) */
const filtros: { valor: Categoria | 'todos', texto: string }[] = [
    { valor: 'todos', texto: 'Todos' },
    ...(Object.keys(nombresCategoria) as Categoria[]).map((valor) => ({ valor, texto: nombresCategoria[valor] })),
]

function normalizar(texto: string) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function ExplorarProductos() {
    const { productos } = useProductos()
    const [texto, setTexto] = useState('')            
    const [busqueda, setBusqueda] = useState('')     
    const [categoria, setCategoria] = useState<Categoria | 'todos'>('todos')

    function manejarBusqueda(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault()
        setBusqueda(texto)
    }

    const productosFiltrados = productos.filter((producto) =>
        (categoria === 'todos' || producto.categoria === categoria) &&
        normalizar(producto.nombre).includes(normalizar(busqueda.trim()))
    )

    const cantidad = productosFiltrados.length

    return (
        <>
            <Encabezado/>
            <main className = "pagina">
                <section className = "explorar">
                    <TituloSeccion
                        etiqueta = "Catálogo"
                        titulo = "Explora productos locales"
                        descripcion = "Compra directamente a productores de tu región."
                    />

                    <form className = "explorar-buscador" role = "search" onSubmit = {manejarBusqueda}>
                        <input
                            type = "search"
                            aria-label = "Buscar productos"
                            placeholder = "Buscar frutas, verduras, lácteos..."
                            value = {texto}
                            onChange = {(evento) => setTexto(evento.target.value)}
                        />
                        <Botones type = "submit">Buscar</Botones>
                    </form>

                    <div className = "explorar-filtros">
                        {filtros.map((filtro) => (
                            <button
                                key = {filtro.valor}
                                type = "button"
                                className = {categoria === filtro.valor ? 'filtro filtro-activo' : 'filtro'}
                                aria-pressed = {categoria === filtro.valor}
                                onClick = {() => setCategoria(filtro.valor)}
                            >
                                {filtro.texto}
                            </button>
                        ))}
                    </div>

                    <p className = "explorar-cantidad">
                        {cantidad} {cantidad === 1 ? 'producto encontrado' : 'productos encontrados'}
                    </p>

                    {cantidad > 0
                        ? <ListaProductos productos = {productosFiltrados}/>
                        : <p className = "explorar-vacio">No encontramos productos con esa búsqueda.</p>
                    }
                </section>
            </main>
        </>
    )
}
