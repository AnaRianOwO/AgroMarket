import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Resumen } from './Resumen.tsx'

describe('Resumen', () => {
    it('muestra cada dato con dos digitos', () => {
        render(<Resumen datos = {[{ valor: 3, texto: 'Pendientes' }, { valor: 12, texto: 'Aceptados' }]}/>)
        expect(screen.getByText('Pendientes')).toBeInTheDocument()
        expect(screen.getByText('03')).toBeInTheDocument()
        expect(screen.getByText('12')).toBeInTheDocument()
    })

    it('muestra el cero como "00" (caso limite)', () => {
        render(<Resumen datos = {[{ valor: 0, texto: 'Rechazados' }]}/>)
        expect(screen.getByText('00')).toBeInTheDocument()
    })

    it('resalta solo los datos marcados como destacados', () => {
        render(<Resumen datos = {[
            { valor: 1, texto: 'Uno', destacado: true },
            { valor: 2, texto: 'Dos' },
        ]}/>)
        expect(screen.getByText('01')).toHaveClass('resumen-valor-destacado')
        expect(screen.getByText('02')).not.toHaveClass('resumen-valor-destacado')
    })
})
