import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderPagina } from '../test/utils.tsx'
import { DetalleProducto } from './DetalleProducto.tsx'
import { leerTabla } from '../services/baseDatos.ts'
import type { Pedido } from '../types/pedido.ts'

function abrir(id: string) {
    return renderPagina(<DetalleProducto/>, '/productos/:id', `/productos/${id}`)
}

describe('DetalleProducto', () => {
    it('muestra la informacion del producto pedido en la URL', () => {
        abrir('23')   // Cuajada: 8 kg disponibles, $12.000 el kilo
        expect(screen.getByRole('heading', { name: 'Cuajada' })).toBeInTheDocument()
        expect(screen.getByText('Lácteos')).toBeInTheDocument()
        expect(screen.getByText('Publicado por Productora Marta Gómez')).toBeInTheDocument()
        expect(screen.getByText(/\$12[.,]?000/)).toBeInTheDocument()
        expect(screen.getByText('por kilogramo')).toBeInTheDocument()
        expect(screen.getByText('Disponible · 8 kg')).toBeInTheDocument()
    })

    it('empieza pidiendo 1 unidad y no deja bajar de ahi', () => {
        abrir('23')
        expect(screen.getByText('1')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Quitar uno' })).toBeDisabled()
    })

    it('no deja pedir mas que la cantidad disponible', async () => {
        abrir('23')
        for (let i = 0; i < 7; i++) {
            await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        }
        expect(screen.getByText('8')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Agregar uno' })).toBeDisabled()
    })

    it('confirma la solicitud con la cantidad elegida', async () => {
        abrir('23')
        await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar producto' }))
        expect(screen.getByText('Solicitaste 3 kg de Cuajada.')).toBeInTheDocument()
    })

    it('guarda la solicitud como un pedido pendiente en la base de datos', async () => {
        abrir('23')
        await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar producto' }))

        const pedidos = leerTabla<Pedido>('pedidos', [])
        expect(pedidos).toHaveLength(17 + 1)
        expect(pedidos[0]).toMatchObject({ comprador: 'Andres Gomez', productoId: 23, cantidad: 2, estado: 'pendiente' })
    })

    it('no guarda ningun pedido solo por abrir la pagina', () => {
        abrir('23')
        expect(localStorage.getItem('agromarket:pedidos')).toBeNull()
    })

    it('oculta el mensaje si se cambia la cantidad despues de solicitar', async () => {
        abrir('23')
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar producto' }))
        expect(screen.getByText(/Solicitaste 1 kg/)).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        expect(screen.queryByText(/Solicitaste/)).not.toBeInTheDocument()
    })

    it('avisa cuando el producto no existe y ofrece volver al catalogo', () => {
        abrir('999')
        expect(screen.getByText('No encontramos este producto.')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Volver a los productos' })).toHaveAttribute('href', '/productos')
    })

    it('trata un id que no es numero como producto inexistente', () => {
        abrir('abc')
        expect(screen.getByText('No encontramos este producto.')).toBeInTheDocument()
    })
})
