import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { Inicio } from './Inicio.tsx'

describe('Inicio', () => {
    it('reune el encabezado, la portada y el listado de productos', () => {
        renderConRuta(<Inicio/>)
        expect(screen.getByRole('banner')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: /productos frescos/i })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Lo mejor de nuestra tierra' })).toBeInTheDocument()
    })
})
