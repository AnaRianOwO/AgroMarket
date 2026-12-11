import { useState } from 'react'
import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Botones } from './Botones.tsx'

export function Encabezado() {
    // En tablet y celular el menu se esconde y se abre con el boton ☰
    const [menuAbierto, setMenuAbierto] = useState(false)

    return (
        <header className = "encabezado">
            <h1 className = "">AgroMarket</h1>

            {/* Solo se ve en tablet y celular (ver app.css) */}
            <button
                type = "button"
                className = "encabezado-menu-boton"
                aria-label = {menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded = {menuAbierto}
                aria-controls = "encabezado-navegacion"
                onClick = {() => setMenuAbierto(!menuAbierto)}
            >
                <FontAwesomeIcon icon = {menuAbierto ? faXmark : faBars}/>
            </button>

            {/* Al hacer clic en un enlace, el menu se cierra */}
            <div
                id = "encabezado-navegacion"
                className = {menuAbierto ? 'encabezado-navegacion encabezado-navegacion-abierta' : 'encabezado-navegacion'}
                onClick = {() => setMenuAbierto(false)}
            >
                <ul>
                    <li><Link to = "/">Inicio</Link></li>
                    <li><Link to = "/productos">Explorar productos</Link></li>
                    <li><a href="#" target="_blank" rel="noopener noreferrer">Cómo funciona</a></li>
                </ul>
                <div className = "encabezado-acciones">
                    <Link to = "/iniciar-sesion" className = "btn-secundario">Ingresar</Link>
                    <Botones to = "/crear-cuenta">Crear cuenta</Botones>
                </div>
            </div>
        </header>
    )
}
