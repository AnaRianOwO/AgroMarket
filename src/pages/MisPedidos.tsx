import { MenuLateral } from '../components/MenuLateral.tsx'
import { TituloSeccion } from '../components/TituloSeccion.tsx'
import { Resumen } from '../components/Resumen.tsx'
import { EtiquetaEstado } from '../components/EtiquetaEstado.tsx'
import { usePedidos } from '../hooks/usePedidos.ts'
import { useProductos } from '../hooks/useProductos.ts'
import { compradorDePrueba } from '../data/usuarios.ts'
import { enlacesComprador } from '../data/menus.ts'
import type { EstadoPedido } from '../types/pedido.ts'
import { formatearFecha, nombresUnidad } from '../utils/formato.ts'
import '../styles/panelUsuario.css'

export function MisPedidos() {
    const { pedidos: todosLosPedidos } = usePedidos()
    const { productos } = useProductos()
    const pedidos = todosLosPedidos.filter((pedido) => pedido.comprador === compradorDePrueba)

    function contar(estado: EstadoPedido) {
        return pedidos.filter((pedido) => pedido.estado === estado).length
    }

    return (
        <div className = "panel-usuario">
            <MenuLateral rol = "Comprador" enlaces = {enlacesComprador}/>

            <main className = "panel-usuario-contenido">
                <TituloSeccion
                    etiqueta = "Área de comprador"
                    titulo = "Mis pedidos"
                    descripcion = "Consulta el estado de las solicitudes que has enviado."
                />

                <Resumen datos = {[
                    { valor: contar('pendiente'), texto: 'Pendientes' },
                    { valor: contar('aceptado'),  texto: 'Aceptados', destacado: true },
                    { valor: contar('rechazado'), texto: 'Rechazados' },
                ]}/>

                <section>
                    <h3 className = "panel-usuario-subtitulo">Historial de solicitudes</h3>
                    <div className = "tabla-contenedor">
                    <table className = "tabla">
                        <thead>
                            <tr>
                                <th scope = "col">Producto</th>
                                <th scope = "col">Productor</th>
                                <th scope = "col">Cantidad</th>
                                <th scope = "col">Fecha</th>
                                <th scope = "col">Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pedidos.map((pedido) => {
                                const producto = productos.find((p) => p.id === pedido.productoId)
                                if (!producto) return null

                                return (
                                    <tr key = {pedido.id}>
                                        <td>{producto.nombre}</td>
                                        <td>{producto.productor}</td>
                                        <td>{pedido.cantidad} {nombresUnidad[producto.unidad].corta}</td>
                                        <td>{formatearFecha(pedido.fecha)}</td>
                                        <td><EtiquetaEstado estado = {pedido.estado}/></td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    </div>
                </section>
            </main>
        </div>
    )
}
