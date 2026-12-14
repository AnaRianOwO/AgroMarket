import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { MisPedidos } from './MisPedidos.tsx'

// Caso no feliz: un pedido apunta a un producto que ya no existe.
vi.mock('../data/pedidos.ts', async (importarOriginal) => {
    const real = await importarOriginal<typeof import('../data/pedidos.ts')>()
    return {
        pedidos: [
            ...real.pedidos,
            { id: 99, comprador: 'Andres Gomez', productoId: 999, cantidad: 1, fecha: '2026-11-05', estado: 'pendiente' },
        ],
    }
})

describe('MisPedidos con un pedido de un producto inexistente', () => {
    it('no dibuja la fila de ese pedido y no se rompe la pagina', () => {
        renderConRuta(<MisPedidos/>)
        expect(screen.getAllByRole('row')).toHaveLength(12 + 1)
    })
})
