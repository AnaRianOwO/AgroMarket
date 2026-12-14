import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderConRuta } from '../test/utils.tsx'
import { PanelVendedor } from './PanelVendedor.tsx'

const valorDe = (texto: string) => screen.getByText(texto).nextElementSibling

describe('PanelVendedor', () => {
    it('muestra el titulo y el acceso para publicar un producto', () => {
        renderConRuta(<PanelVendedor/>)
        expect(screen.getByRole('heading', { name: 'Gestiona tu producción' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Publicar producto' })).toHaveAttribute('href', '/vendedor/publicar')
    })

    it('resume productos publicados, pendientes y atendidas', () => {
        renderConRuta(<PanelVendedor/>)
        expect(valorDe('Productos publicados')).toHaveTextContent('04')
        expect(valorDe('Pedidos pendientes')).toHaveTextContent('03')
        expect(valorDe('Solicitudes atendidas')).toHaveTextContent('05')
    })

    it('lista solo las 5 solicitudes mas recientes', () => {
        renderConRuta(<PanelVendedor/>)
        expect(screen.getAllByRole('row')).toHaveLength(5 + 1)
        expect(screen.getAllByRole('button', { name: 'Revisar' })).toHaveLength(5)
        expect(screen.getByText('María López')).toBeInTheDocument()
        expect(screen.queryByText('Laura Mejía')).not.toBeInTheDocument()
    })

    it('muestra el producto, la cantidad y el estado de una solicitud', () => {
        renderConRuta(<PanelVendedor/>)
        const fila = screen.getByRole('row', { name: /María López/ })
        expect(fila).toHaveTextContent('Cebolla cabezona')
        expect(fila).toHaveTextContent('5 kg')
        expect(fila).toHaveTextContent('Pendiente')
    })

    it('explica cuando permanecen pendientes las solicitudes', () => {
        renderConRuta(<PanelVendedor/>)
        expect(screen.getByText(/permanecen Pendientes/)).toBeInTheDocument()
    })
})
