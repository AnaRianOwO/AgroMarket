import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConRuta } from '../test/utils.tsx'
import { Encabezado } from './Encabezado.tsx'

describe('Encabezado', () => {
    it('muestra el nombre de la plataforma y los enlaces principales', () => {
        renderConRuta(<Encabezado/>)
        expect(screen.getByRole('heading', { name: 'AgroMarket' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Explorar productos' })).toHaveAttribute('href', '/productos')
        expect(screen.getByRole('link', { name: 'Ingresar' })).toHaveAttribute('href', '/iniciar-sesion')
        expect(screen.getByRole('link', { name: 'Crear cuenta' })).toHaveAttribute('href', '/crear-cuenta')
    })

    it('abre y cierra el menu con el boton de hamburguesa', async () => {
        renderConRuta(<Encabezado/>)
        const abrir = screen.getByRole('button', { name: 'Abrir menú' })
        expect(abrir).toHaveAttribute('aria-expanded', 'false')

        await userEvent.click(abrir)
        const cerrar = screen.getByRole('button', { name: 'Cerrar menú' })
        expect(cerrar).toHaveAttribute('aria-expanded', 'true')

        await userEvent.click(cerrar)
        expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false')
    })

    it('cierra el menu al elegir un enlace', async () => {
        renderConRuta(<Encabezado/>)
        await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }))
        await userEvent.click(screen.getByRole('link', { name: 'Inicio' }))
        expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument()
    })
})
