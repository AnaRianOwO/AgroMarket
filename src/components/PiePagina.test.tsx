import { describe, it, expect, vi, afterEach } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { PiePagina } from './PiePagina.tsx'

describe('PiePagina', () => {
    afterEach(() => vi.useRealTimers())

    it('muestra los enlaces de navegacion y el contacto', () => {
        renderConRuta(<PiePagina/>)
        expect(screen.getByRole('navigation', { name: 'Enlaces del pie de página' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Explorar productos' })).toHaveAttribute('href', '/productos')
        expect(screen.getByText('contacto@agromarket.com')).toBeInTheDocument()
    })

    it('muestra el anio actual en los derechos reservados', () => {
        vi.useFakeTimers({ toFake: ['Date'] })
        vi.setSystemTime(new Date('2030-05-01T12:00:00'))
        renderConRuta(<PiePagina/>)
        expect(screen.getByText(/© 2030 AgroMarket/)).toBeInTheDocument()
    })
})
