import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConRuta } from '../test/utils.tsx'
import { CrearCuenta } from './CrearCuenta.tsx'
import { leerTabla } from '../services/baseDatos.ts'
import type { Usuario } from '../types/usuario.ts'

async function llenarFormulario(correo: string) {
    await userEvent.type(screen.getByLabelText('Nombre'), 'Laura')
    await userEvent.type(screen.getByLabelText('Apellido'), 'Mejía')
    await userEvent.type(screen.getByLabelText('Correo electrónico'), correo)
    await userEvent.type(screen.getByLabelText('Contraseña'), 'clave1234')
    await userEvent.click(screen.getByLabelText('Comprador'))
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
}

describe('CrearCuenta', () => {
    it('muestra todos los campos del registro', () => {
        renderConRuta(<CrearCuenta/>)
        expect(screen.getByRole('heading', { name: 'Crea tu cuenta' })).toBeInTheDocument()
        expect(screen.getByLabelText('Nombre')).toBeRequired()
        expect(screen.getByLabelText('Apellido')).toBeRequired()
        expect(screen.getByLabelText('Correo electrónico')).toBeRequired()
        expect(screen.getByLabelText('Contraseña')).toBeRequired()
        expect(screen.getByLabelText('Comprador')).toBeInTheDocument()
        expect(screen.getByLabelText('Vendedor')).toBeInTheDocument()
    })

    it('permite elegir un solo rol', async () => {
        renderConRuta(<CrearCuenta/>)
        await userEvent.click(screen.getByLabelText('Vendedor'))
        expect(screen.getByLabelText('Vendedor')).toBeChecked()
        expect(screen.getByLabelText('Comprador')).not.toBeChecked()
    })

    it('guarda la cuenta en la base de datos y lleva a iniciar sesion', async () => {
        renderConRuta(<CrearCuenta/>, '/crear-cuenta')
        await llenarFormulario('laura@correo.com')

        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/iniciar-sesion')
        expect(leerTabla<Usuario>('usuarios', [])).toContainEqual({
            nombre: 'Laura', apellido: 'Mejía', correo: 'laura@correo.com', contrasena: 'clave1234', rol: 'comprador',
        })
    })

    it('avisa si el correo ya tiene cuenta y no guarda nada', async () => {
        renderConRuta(<CrearCuenta/>, '/crear-cuenta')
        await llenarFormulario('comprador@gmail.com')

        expect(screen.getByRole('alert')).toHaveTextContent('Ya existe una cuenta con ese correo.')
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/crear-cuenta')
        expect(localStorage.getItem('agromarket:usuarios')).toBeNull()
    })

    it('no guarda nada si faltan campos obligatorios', async () => {
        renderConRuta(<CrearCuenta/>, '/crear-cuenta')
        await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/crear-cuenta')
        expect(localStorage.getItem('agromarket:usuarios')).toBeNull()
    })

    it('tiene un enlace para quienes ya tienen cuenta', () => {
        renderConRuta(<CrearCuenta/>)
        expect(screen.getByRole('link', { name: /inicia sesión/i })).toHaveAttribute('href', '/iniciar-sesion')
    })
})
