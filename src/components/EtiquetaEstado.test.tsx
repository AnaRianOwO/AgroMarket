import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EtiquetaEstado } from './EtiquetaEstado.tsx'

describe('EtiquetaEstado', () => {
    it.each([
        ['pendiente', 'Pendiente'],
        ['aceptado', 'Aceptado'],
        ['rechazado', 'Rechazado'],
    ] as const)('para el estado "%s" muestra "%s" con su clase de color', (estado, texto) => {
        render(<EtiquetaEstado estado = {estado}/>)
        expect(screen.getByText(texto)).toHaveClass(`etiqueta-estado-${estado}`)
    })
})
