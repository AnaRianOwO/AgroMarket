import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faRightFromBracket, faXmark } from '@fortawesome/free-solid-svg-icons'

type Enlace = {
    to: string
    texto: string
}

type MenuLateralProps = {
    rol: string
    enlaces: Enlace[]
}

export function MenuLateral({ rol, enlaces }: MenuLateralProps) {
    const navegar = useNavigate()
    // Solo se usa en celular: el boton ☰ abre y cierra el menu desplegable
    const [menuAbierto, setMenuAbierto] = useState(false)

    function cerrarSesion() {
        navegar('/iniciar-sesion')
    }

    return (
        <aside className = {menuAbierto ? 'menu-lateral menu-lateral-abierto' : 'menu-lateral'}>
            <Link to = "/" className = "menu-lateral-logo">AgroMarket</Link>
            <p className = "menu-lateral-rol">{rol}</p>

            <button
                type = "button"
                className = "menu-lateral-boton"
                aria-label = {menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded = {menuAbierto}
                aria-controls = "menu-lateral-navegacion"
                onClick = {() => setMenuAbierto(!menuAbierto)}
            >
                <FontAwesomeIcon icon = {menuAbierto ? faXmark : faBars} aria-hidden = "true"/>
            </button>

            {/* Al tocar un enlace el menu desplegable se cierra */}
            <nav id = "menu-lateral-navegacion" aria-label = "Menú del usuario" onClick = {() => setMenuAbierto(false)}>
                <ul>
                    {enlaces.map((enlace) => (
                        <li key = {enlace.texto}>
                            {enlace.to === '#'
                                ? <a href = "#">{enlace.texto}</a>
                                : <NavLink to = {enlace.to} end>{enlace.texto}</NavLink>
                            }
                        </li>
                    ))}
                </ul>
            </nav>

            <button type = "button" className = "menu-lateral-salir" onClick = {cerrarSesion}>
                <FontAwesomeIcon icon = {faRightFromBracket} aria-hidden = "true"/>
                Cerrar sesión
            </button>
        </aside>
    )
}
