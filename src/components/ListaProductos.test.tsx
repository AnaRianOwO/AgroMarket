import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { ListaProductos } from './ListaProductos.tsx'
import { productos } from '../data/productos.ts'

describe('ListaProductos', () => {
    it('muestra una tarjeta por cada producto recibido', () => {
        renderConRuta(<ListaProductos productos = {productos.slice(0, 3)}/>)
        expect(screen.getAllByRole('article')).toHaveLength(3)
    })

    it('no muestra tarjetas cuando la lista esta vacia', () => {
        renderConRuta(<ListaProductos productos = {[]}/>)
        expect(screen.queryByRole('article')).not.toBeInTheDocument()
    })
})
