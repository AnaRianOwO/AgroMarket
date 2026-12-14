import { describe, it, expect } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useProductos } from './useProductos.ts'
import type { ProductoNuevo } from './useProductos.ts'
import { productos as productosIniciales } from '../data/productos.ts'

const yogur: ProductoNuevo = {
    nombre: 'Yogur natural',
    productor: 'Productora Ana María',
    precio: 6500,
    unidad: 'litro',
    disponible: 12,
    categoria: 'lacteos',
    descripcion: 'Yogur artesanal sin azúcar.',
}

describe('useProductos', () => {
    it('empieza con el catalogo inicial', () => {
        const { result } = renderHook(() => useProductos())
        expect(result.current.productos).toHaveLength(productosIniciales.length)
    })

    it('crea un producto con el siguiente id y lo deja de primero', () => {
        const { result } = renderHook(() => useProductos())

        act(() => { result.current.crearProducto(yogur) })

        expect(result.current.productos).toHaveLength(productosIniciales.length + 1)
        expect(result.current.productos[0]).toEqual({ id: 26, ...yogur })
    })

    it('no repite ids al crear varios productos seguidos', () => {
        const { result } = renderHook(() => useProductos())

        act(() => { result.current.crearProducto(yogur) })
        act(() => { result.current.crearProducto({ ...yogur, nombre: 'Kumis' }) })

        expect(result.current.productos[0]).toMatchObject({ id: 27, nombre: 'Kumis' })
        expect(result.current.productos[1]).toMatchObject({ id: 26, nombre: 'Yogur natural' })
    })

    it('no modifica los datos iniciales del archivo src/data', () => {
        const { result } = renderHook(() => useProductos())
        act(() => { result.current.crearProducto(yogur) })
        expect(productosIniciales).toHaveLength(25)
    })
})
