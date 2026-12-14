import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConRuta } from '../test/utils.tsx'
import { ExplorarProductos } from './ExplorarProductos.tsx'
import { productos } from '../data/productos.ts'

async function buscar(texto: string) {
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), texto)
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }))
}

describe('ExplorarProductos', () => {
    it('muestra todos los productos al abrir la pagina', () => {
        renderConRuta(<ExplorarProductos/>)
        expect(screen.getByText(`${productos.length} productos encontrados`)).toBeInTheDocument()
        expect(screen.getAllByRole('article')).toHaveLength(productos.length)
        expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true')
    })

    it.each([
        ['Lácteos', 3],
        ['Granos', 4],
        ['Otros', 2],
    ])('el filtro "%s" muestra %i productos', async (categoria, esperados) => {
        renderConRuta(<ExplorarProductos/>)
        await userEvent.click(screen.getByRole('button', { name: categoria }))
        expect(screen.getAllByRole('article')).toHaveLength(esperados)
        expect(screen.getByRole('button', { name: categoria })).toHaveAttribute('aria-pressed', 'true')
    })

    it('el filtro "Todos" vuelve a mostrar el catalogo completo', async () => {
        renderConRuta(<ExplorarProductos/>)
        await userEvent.click(screen.getByRole('button', { name: 'Lácteos' }))
        await userEvent.click(screen.getByRole('button', { name: 'Todos' }))
        expect(screen.getAllByRole('article')).toHaveLength(productos.length)
    })

    it('no filtra mientras se escribe, solo al pulsar Buscar', async () => {
        renderConRuta(<ExplorarProductos/>)
        await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'queso')
        expect(screen.getAllByRole('article')).toHaveLength(productos.length)
    })

    it('busca por nombre y usa el singular cuando hay un solo resultado', async () => {
        renderConRuta(<ExplorarProductos/>)
        await buscar('queso')
        expect(screen.getByText('1 producto encontrado')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Queso campesino' })).toBeInTheDocument()
    })

    it('la busqueda ignora tildes y mayusculas', async () => {
        renderConRuta(<ExplorarProductos/>)
        await buscar('FRIJOL')
        expect(screen.getByRole('heading', { name: 'Fríjol cargamanto' })).toBeInTheDocument()
    })

    it('combina el filtro de categoria con el texto buscado', async () => {
        renderConRuta(<ExplorarProductos/>)
        await userEvent.click(screen.getByRole('button', { name: 'Lácteos' }))
        await buscar('leche')
        expect(screen.getAllByRole('article')).toHaveLength(1)
    })

    it('avisa cuando no hay resultados', async () => {
        renderConRuta(<ExplorarProductos/>)
        await buscar('zzzz')
        expect(screen.getByText('0 productos encontrados')).toBeInTheDocument()
        expect(screen.getByText('No encontramos productos con esa búsqueda.')).toBeInTheDocument()
        expect(screen.queryByRole('article')).not.toBeInTheDocument()
    })
})
