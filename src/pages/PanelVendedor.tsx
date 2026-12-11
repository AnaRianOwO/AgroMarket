import { MenuLateral } from '../components/MenuLateral.tsx'
import { TituloSeccion } from '../components/TituloSeccion.tsx'
import { Resumen } from '../components/Resumen.tsx'
import { EtiquetaEstado } from '../components/EtiquetaEstado.tsx'
import { Botones } from '../components/Botones.tsx'
import { pedidos } from '../data/pedidos.ts'
import { productos } from '../data/productos.ts'
import { productorDePrueba } from '../data/usuarios.ts'
import { enlacesVendedor } from '../data/menus.ts'
import { nombresUnidad } from '../utils/formato.ts'
import '../styles/panelUsuario.css'

export function PanelVendedor() {
    // Productos que publico este vendedor
    const misProductos = productos.filter((producto) => producto.productor === productorDePrueba)

    // Pedidos que le hicieron a esos productos
    const pedidosRecibidos = pedidos.filter((pedido) =>
        misProductos.some((producto) => producto.id === pedido.productoId)
    )

    const pendientes = pedidosRecibidos.filter((pedido) => pedido.estado === 'pendiente').length
    const atendidas = pedidosRecibidos.length - pendientes   // aceptadas + rechazadas

    // Solo las 5 mas recientes (la lista ya esta ordenada de la mas nueva a la mas vieja)
    const recientes = pedidosRecibidos.slice(0, 5)

    return (
        <div className = "panel-usuario">
            <MenuLateral rol = "Vendedor" enlaces = {enlacesVendedor}/>

            <main className = "panel-usuario-contenido">
                {/* Titulo a la izquierda y boton a la derecha */}
                <div className = "panel-usuario-encabezado">
                    <TituloSeccion
                        etiqueta = "Panel de vendedor"
                        titulo = "Gestiona tu producción"
                        descripcion = "Administra tus publicaciones y responde las solicitudes de compra."
                    />
                    <Botones to = "/vendedor/publicar">Publicar producto</Botones>
                </div>

                <Resumen datos = {[
                    { valor: misProductos.length, texto: 'Productos publicados',  destacado: true },
                    { valor: pendientes,          texto: 'Pedidos pendientes',    destacado: true },
                    { valor: atendidas,           texto: 'Solicitudes atendidas', destacado: true },
                ]}/>

                <section>
                    <h3 className = "panel-usuario-subtitulo">Solicitudes recientes</h3>
                    <div className = "tabla-contenedor">
                    <table className = "tabla">
                        <thead>
                            <tr>
                                <th scope = "col">Comprador</th>
                                <th scope = "col">Producto solicitado</th>
                                <th scope = "col">Cantidad</th>
                                <th scope = "col" className = "tabla-centro">Estado</th>
                                <th scope = "col">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recientes.map((pedido) => {
                                const producto = misProductos.find((p) => p.id === pedido.productoId)
                                if (!producto) return null

                                return (
                                    <tr key = {pedido.id}>
                                        <td>{pedido.comprador}</td>
                                        <td>{producto.nombre}</td>
                                        <td>{pedido.cantidad} {nombresUnidad[producto.unidad].corta}</td>
                                        <td className = "tabla-centro"><EtiquetaEstado estado = {pedido.estado}/></td>
                                        {/* Aun no hace nada: despues abrira el pedido para aceptarlo o rechazarlo */}
                                        <td><Botones>Revisar</Botones></td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    </div>

                    <p className = "panel-usuario-nota">
                        Las solicitudes permanecen Pendientes hasta que el vendedor las acepte o rechace.
                    </p>
                </section>
            </main>
        </div>
    )
}
