import { describe, it, expect } from 'vitest'
import { screen, within } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { MisPedidos } from './MisPedidos.tsx'

const valorDe = (texto: string) => screen.getByText(texto).nextElementSibling

describe('MisPedidos', () => {
    it('muestra el titulo y el menu lateral del comprador', () => {
        renderConRuta(<MisPedidos/>)
        expect(screen.getByRole('heading', { name: 'Mis pedidos' })).toBeInTheDocument()
        expect(screen.getByText('Comprador')).toBeInTheDocument()
    })

    it('cuenta los pedidos por estado', () => {
        renderConRuta(<MisPedidos/>)
        expect(valorDe('Pendientes')).toHaveTextContent('03')
        expect(valorDe('Aceptados')).toHaveTextContent('08')
        expect(valorDe('Rechazados')).toHaveTextContent('01')
    })

    it('lista solo los pedidos del comprador de prueba', () => {
        renderConRuta(<MisPedidos/>)
        expect(screen.getAllByRole('row')).toHaveLength(12 + 1)   // 12 pedidos + encabezado
        expect(screen.queryByText('Cebolla cabezona')).not.toBeInTheDocument()   // pedido de otra persona
    })

    it('muestra producto, productor, cantidad, fecha y estado de cada pedido', () => {
        renderConRuta(<MisPedidos/>)
        const fila = screen.getByRole('row', { name: /Papa pastusa/ })
        expect(within(fila).getByText('Productor Jorge Rojas')).toBeInTheDocument()
        expect(within(fila).getByText('5 kg')).toBeInTheDocument()
        expect(within(fila).getByText('02 nov 2026')).toBeInTheDocument()
        expect(within(fila).getByText('Pendiente')).toBeInTheDocument()
    })
})
