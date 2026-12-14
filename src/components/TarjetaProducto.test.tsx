import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { TarjetaProducto } from './TarjetaProducto.tsx'
import type { Producto } from '../types/producto.ts'

const producto: Producto = {
    id: 7, nombre: 'Cebolla larga', productor: 'Productora Marta Gómez', precio: 3000,
    unidad: 'kg', disponible: 35, categoria: 'frutas-verduras', descripcion: 'Fresca.',
}

describe('TarjetaProducto', () => {
    it('muestra nombre, productor y precio con su unidad', () => {
        renderConRuta(<TarjetaProducto producto = {producto}/>)
        expect(screen.getByRole('heading', { name: 'Cebolla larga' })).toBeInTheDocument()
        expect(screen.getByText('Productora Marta Gómez')).toBeInTheDocument()
        expect(screen.getByText(/\$3[.,]?000 \/ kg/)).toBeInTheDocument()
    })

    it('enlaza al detalle del producto', () => {
        renderConRuta(<TarjetaProducto producto = {producto}/>)
        expect(screen.getByRole('link', { name: /ver producto/i })).toHaveAttribute('href', '/productos/7')
    })
})
