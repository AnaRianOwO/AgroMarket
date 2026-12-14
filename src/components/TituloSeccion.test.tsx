import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TituloSeccion } from './TituloSeccion.tsx'

describe('TituloSeccion', () => {
    it('muestra etiqueta, titulo y descripcion', () => {
        render(<TituloSeccion etiqueta = "Catálogo" titulo = "Explora" descripcion = "Compra local."/>)
        expect(screen.getByText('Catálogo')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Explora' })).toBeInTheDocument()
        expect(screen.getByText('Compra local.')).toBeInTheDocument()
    })
})
