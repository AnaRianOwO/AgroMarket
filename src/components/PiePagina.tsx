import { Link } from 'react-router'

export function PiePagina() {
    const anio = new Date().getFullYear()

    return (
        <footer className = "pie-pagina">
            <div className = "pie-pagina-contenido">
                <div>
                    <h2>AgroMarket</h2>
                    <p className = "pie-pagina-descripcion">
                        Conectamos a los productores del campo con quienes buscan alimentos frescos y locales.
                    </p>
                </div>

                <nav aria-label = "Enlaces del pie de página">
                    <h3>Explorar</h3>
                    <ul>
                        <li><Link to = "/">Inicio</Link></li>
                        <li><Link to = "/productos">Explorar productos</Link></li>
                        <li><a href = "#">Cómo funciona</a></li>
                    </ul>
                </nav>

                <div>
                    <h3>Contacto</h3>
                    <ul>
                        <li><a href = "#">contacto@agromarket.com</a></li>
                        <li>Colombia</li>
                    </ul>
                </div>
            </div>

            <p className = "pie-pagina-derechos">
                © {anio} AgroMarket. Todos los derechos reservados.
            </p>
        </footer>
    )
}
