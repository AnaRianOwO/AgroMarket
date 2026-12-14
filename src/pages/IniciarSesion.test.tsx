import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConRuta } from '../test/utils.tsx'
import { IniciarSesion } from './IniciarSesion.tsx'

async function ingresar(correo: string, contrasena: string) {
    await userEvent.type(screen.getByLabelText('Correo electrónico'), correo)
    await userEvent.type(screen.getByLabelText('Contraseña'), contrasena)
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
}

describe('IniciarSesion', () => {
    it('muestra el formulario sin errores al abrir la pagina', () => {
        renderConRuta(<IniciarSesion/>, '/iniciar-sesion')
        expect(screen.getByRole('heading', { name: 'Bienvenido de nuevo' })).toBeInTheDocument()
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })

    it('lleva al panel del vendedor si el usuario es vendedor', async () => {
        renderConRuta(<IniciarSesion/>, '/iniciar-sesion')
        await ingresar('vendedor@gmail.com', '123456789')
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/vendedor')
    })

    it('lleva a los pedidos si el usuario es comprador', async () => {
        renderConRuta(<IniciarSesion/>, '/iniciar-sesion')
        await ingresar('comprador@gmail.com', '123456789')
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/comprador')
    })

    it('ignora mayusculas y espacios en el correo', async () => {
        renderConRuta(<IniciarSesion/>, '/iniciar-sesion')
        await ingresar('  COMPRADOR@Gmail.com ', '123456789')
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/comprador')
    })

    it('muestra un error si la contrasena es incorrecta y no navega', async () => {
        renderConRuta(<IniciarSesion/>, '/iniciar-sesion')
        await ingresar('comprador@gmail.com', 'clave-equivocada')
        expect(screen.getByRole('alert')).toHaveTextContent('El correo o la contraseña no son correctos.')
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/iniciar-sesion')
    })

    it('muestra un error si el correo no existe', async () => {
        renderConRuta(<IniciarSesion/>, '/iniciar-sesion')
        await ingresar('nadie@correo.com', '123456789')
        expect(screen.getByRole('alert')).toBeInTheDocument()
    })

    it('tiene un enlace para crear una cuenta', () => {
        renderConRuta(<IniciarSesion/>)
        expect(screen.getByRole('link', { name: /crear una cuenta/i })).toHaveAttribute('href', '/crear-cuenta')
    })
})
