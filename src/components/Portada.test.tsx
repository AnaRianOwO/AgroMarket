import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { Portada } from './Portada.tsx'

describe('Portada', () => {
    it('muestra el mensaje principal y lleva al catalogo', () => {
        renderConRuta(<Portada/>)
        expect(screen.getByRole('heading', { name: /productos frescos/i })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Explorar productos' })).toHaveAttribute('href', '/productos')
    })
})
