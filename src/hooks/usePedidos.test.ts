import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { usePedidos } from './usePedidos.ts'
import { pedidos as pedidosIniciales } from '../data/pedidos.ts'

describe('usePedidos', () => {
    afterEach(() => vi.useRealTimers())

    it('empieza con los pedidos iniciales', () => {
        const { result } = renderHook(() => usePedidos())
        expect(result.current.pedidos).toHaveLength(pedidosIniciales.length)
    })

    it('crea el pedido como pendiente, con la fecha de hoy y el siguiente id', () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(2026, 11, 13, 10, 0))   // 13 de diciembre de 2026
        const { result } = renderHook(() => usePedidos())

        act(() => { result.current.crearPedido({ comprador: 'Andres Gomez', productoId: 23, cantidad: 3 }) })

        expect(result.current.pedidos[0]).toEqual({
            id: 18,
            comprador: 'Andres Gomez',
            productoId: 23,
            cantidad: 3,
            fecha: '2026-12-13',
            estado: 'pendiente',
        })
    })

    it('conserva los pedidos anteriores', () => {
        const { result } = renderHook(() => usePedidos())
        act(() => { result.current.crearPedido({ comprador: 'Andres Gomez', productoId: 1, cantidad: 1 }) })
        expect(result.current.pedidos).toHaveLength(pedidosIniciales.length + 1)
    })
})
