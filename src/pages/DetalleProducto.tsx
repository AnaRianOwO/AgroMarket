import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Encabezado } from '../components/Encabezado.tsx'
import { Botones } from '../components/Botones.tsx'
import { SelectorCantidad } from '../components/SelectorCantidad.tsx'
import { useProductos } from '../hooks/useProductos.ts'
import { usePedidos } from '../hooks/usePedidos.ts'
import { compradorDePrueba } from '../data/usuarios.ts'
import { formatearPrecio, nombresCategoria, nombresUnidad } from '../utils/formato.ts'
import '../styles/detalleProducto.css'

export function DetalleProducto() {
    const { id } = useParams()
    const { productos } = useProductos()
    const { crearPedido } = usePedidos()
    const producto = productos.find((p) => p.id === Number(id))

    const [cantidad, setCantidad] = useState(1)
    const [solicitado, setSolicitado] = useState(false)

    if (!producto) {
        return (
            <>
                <Encabezado/>
                <main className = "pagina detalle">
                    <p>No encontramos este producto.</p>
                    <Link to = "/productos" className = "detalle-volver">Volver a los productos</Link>
                </main>
            </>
        )
    }

    const unidad = nombresUnidad[producto.unidad]

    // Guarda el pedido en la base de datos: despues aparece en "Mis pedidos" y en el panel del vendedor.
    function solicitar(productoId: number) {
        crearPedido({ comprador: compradorDePrueba, productoId, cantidad })
        setSolicitado(true)
    }

    return (
        <>
            <Encabezado/>
            <main className = "pagina detalle">
                <nav aria-label = "Ruta de navegación" className = "detalle-ruta">
                    <Link to = "/">Inicio</Link>
                    <span aria-hidden = "true">/</span>
                    <Link to = "/productos">Productos</Link>
                    <span aria-hidden = "true">/</span>
                    <span aria-current = "page">{producto.nombre}</span>
                </nav>

                <section className = "detalle-contenido">
                    <div className = "detalle-imagen">
                        <span>Foto del producto</span>
                    </div>

                    <div className = "detalle-informacion">
                        <p className = "detalle-categoria">{nombresCategoria[producto.categoria]}</p>
                        <h2>{producto.nombre}</h2>
                        <p className = "detalle-productor">Publicado por {producto.productor}</p>

                        <p className = "detalle-precio">
                            <strong>{formatearPrecio(producto.precio)}</strong>
                            <span>por {unidad.larga}</span>
                        </p>

                        <h3>Descripción del producto</h3>
                        <p className = "detalle-descripcion">{producto.descripcion}</p>

                        <p className = "detalle-disponible">
                            Disponible · {producto.disponible} {unidad.corta}
                        </p>

                        <label htmlFor = "cantidad" className = "detalle-etiqueta">Cantidad solicitada</label>
                        <SelectorCantidad
                            id = "cantidad"
                            valor = {cantidad}
                            maximo = {producto.disponible}
                            onCambiar = {(nueva) => { setCantidad(nueva); setSolicitado(false) }}
                        />

                        <Botones onClick = {() => solicitar(producto.id)}>Solicitar producto</Botones>
                        {solicitado && (
                            <p className = "detalle-mensaje" role = "status">
                                Solicitaste {cantidad} {unidad.corta} de {producto.nombre}.
                            </p>
                        )}
                    </div>
                </section>
            </main>
        </>
    )
}
