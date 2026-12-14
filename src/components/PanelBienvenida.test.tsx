import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { PanelBienvenida } from './PanelBienvenida.tsx'

describe('PanelBienvenida', () => {
    it('muestra el lema y un enlace al inicio', () => {
        renderConRuta(<PanelBienvenida/>)
        expect(screen.getByRole('heading', { name: /el campo más cerca de tu hogar/i })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'AgroMarket' })).toHaveAttribute('href', '/')
    })
})
