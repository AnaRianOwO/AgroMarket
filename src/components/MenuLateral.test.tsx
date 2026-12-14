import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConRuta } from '../test/utils.tsx'
import { MenuLateral } from './MenuLateral.tsx'

const enlaces = [
    { to: '/vendedor', texto: 'Resumen' },
    { to: '#', texto: 'Mi perfil' },
]

describe('MenuLateral', () => {
    it('muestra el rol y los enlaces recibidos', () => {
        renderConRuta(<MenuLateral rol = "Vendedor" enlaces = {enlaces}/>)
        expect(screen.getByText('Vendedor')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Resumen' })).toHaveAttribute('href', '/vendedor')
        expect(screen.getByRole('link', { name: 'Mi perfil' })).toHaveAttribute('href', '#')
    })

    it('abre y cierra el menu en pantallas pequenas', async () => {
        const { container } = renderConRuta(<MenuLateral rol = "Comprador" enlaces = {enlaces}/>)
        const lateral = container.querySelector('aside')

        await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }))
        expect(lateral).toHaveClass('menu-lateral-abierto')

        await userEvent.click(screen.getByRole('button', { name: 'Cerrar menú' }))
        expect(lateral).not.toHaveClass('menu-lateral-abierto')
    })

    it('cierra el menu al elegir una opcion', async () => {
        const { container } = renderConRuta(<MenuLateral rol = "Comprador" enlaces = {enlaces}/>)
        await userEvent.click(screen.getByRole('button', { name: 'Abrir menú' }))
        await userEvent.click(screen.getByRole('link', { name: 'Resumen' }))
        expect(container.querySelector('aside')).not.toHaveClass('menu-lateral-abierto')
    })

    it('lleva a iniciar sesion al cerrar sesion', async () => {
        renderConRuta(<MenuLateral rol = "Comprador" enlaces = {enlaces}/>, '/comprador')
        await userEvent.click(screen.getByRole('button', { name: /cerrar sesión/i }))
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/iniciar-sesion')
    })
})
