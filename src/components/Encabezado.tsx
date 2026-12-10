import { Link } from 'react-router'
import { Botones } from './Botones.tsx'

export function Encabezado() {
    return (
        <header className = "encabezado">
            <h1 className = "">AgroMarket</h1>
            <ul>
                <li><Link to = "/">Inicio</Link></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Explorar productos</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">Cómo funciona</a></li>
            </ul>
            <div className = "encabezado-acciones">
                <Link to = "/iniciar-sesion" className = "btn-secundario">Ingresar</Link>
                <Botones to = "/crear-cuenta">Crear cuenta</Botones>
            </div>
        </header>
    )
}