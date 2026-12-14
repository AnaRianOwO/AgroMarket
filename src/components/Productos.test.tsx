import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { Productos } from './Productos.tsx'
import { productos } from '../data/productos.ts'

describe('Productos', () => {
    it('muestra el titulo de la seccion y todos los productos del catalogo', () => {
        renderConRuta(<Productos/>)
        expect(screen.getByRole('heading', { name: 'Lo mejor de nuestra tierra' })).toBeInTheDocument()
        expect(screen.getAllByRole('article')).toHaveLength(productos.length)
    })
})
