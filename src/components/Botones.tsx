import type { ReactNode } from 'react'
import { Link } from 'react-router'

/*
  Boton principal reutilizable:
  - Con "to"  es un enlace <a> que lleva a otra pagina.
  - Sin "to"  es un <button> para acciones (enviar, guardar, borrar...).
*/
type BotonesProps = {
    children: ReactNode                       // el texto del boton
    to?: string                               // direccion a la que lleva
    type?: 'button' | 'submit' | 'reset'      // tipo de boton, por defecto "button"
    onClick?: () => void                      // accion al hacer clic
}

export function Botones({ children, to, type = 'button', onClick }: BotonesProps) {
    if (to) {
        return (
            <Link to = {to} className = "btn-principal">
                {children}
            </Link>
        )
    }

    return (
        <button type = {type} className = "btn-principal" onClick = {onClick}>
            {children}
        </button>
    )
}
