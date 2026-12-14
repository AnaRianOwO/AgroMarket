import { describe, it, expect } from 'vitest'
import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderPagina } from '../test/utils.tsx'
import { PublicarProducto } from './PublicarProducto.tsx'
import { productos as productosIniciales } from '../data/productos.ts'
import { leerTabla } from '../services/baseDatos.ts'
import type { Producto } from '../types/producto.ts'

// Lo que hay guardado en la tabla "productos" de la base de datos local.
const guardados = () => leerTabla<Producto>('productos', productosIniciales)

function abrir() {
    return renderPagina(<PublicarProducto/>, '/vendedor/publicar', '/vendedor/publicar')
}

async function llenarFormulario(nombre = 'Yogur natural') {
    await userEvent.type(screen.getByLabelText('Nombre del producto'), nombre)
    await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'lacteos')
    await userEvent.type(screen.getByLabelText('Precio'), '6500')
    await userEvent.type(screen.getByLabelText('Cantidad disponible'), '12')
    await userEvent.selectOptions(screen.getByLabelText('Unidad de venta'), 'litro')
    await userEvent.type(screen.getByLabelText('Descripción'), '  Yogur artesanal sin azúcar.  ')
}

describe('PublicarProducto', () => {
    const cantidadInicial = productosIniciales.length

    it('muestra todos los campos obligatorios', () => {
        abrir()
        expect(screen.getByRole('heading', { name: 'Publicar producto' })).toBeInTheDocument()
        for (const campo of ['Nombre del producto', 'Categoría', 'Precio', 'Cantidad disponible', 'Unidad de venta', 'Descripción']) {
            expect(screen.getByLabelText(campo)).toBeRequired()
        }
    })

    it('ofrece una opcion por cada categoria y cada unidad', () => {
        abrir()
        expect(screen.getByRole('option', { name: 'Granos' })).toBeInTheDocument()
        expect(screen.getByRole('option', { name: 'cubeta (30 und)' })).toBeInTheDocument()
    })

    it('guarda el producto con los datos escritos y vuelve al panel', async () => {
        abrir()
        await llenarFormulario()
        await userEvent.click(screen.getByRole('button', { name: 'Guardar producto' }))

        expect(guardados()).toHaveLength(cantidadInicial + 1)
        expect(guardados()[0]).toMatchObject({
            id: 26,
            nombre: 'Yogur natural',
            productor: 'Productora Ana María',
            precio: 6500,
            unidad: 'litro',
            disponible: 12,
            categoria: 'lacteos',
            descripcion: 'Yogur artesanal sin azúcar.',
        })
        expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/vendedor')
    })

    it('elimina los espacios sobrantes del nombre', async () => {
        abrir()
        await llenarFormulario('   Yogur natural   ')
        await userEvent.click(screen.getByRole('button', { name: 'Guardar producto' }))
        expect(guardados()[0].nombre).toBe('Yogur natural')
    })

    it('no guarda nada si faltan campos obligatorios', async () => {
        abrir()
        await userEvent.click(screen.getByRole('button', { name: 'Guardar producto' }))
        expect(guardados()).toHaveLength(cantidadInicial)
        expect(screen.queryByTestId('ruta-actual')).not.toBeInTheDocument()
    })

    it('tiene un enlace para cancelar', () => {
        abrir()
        expect(screen.getByRole('link', { name: 'Cancelar' })).toHaveAttribute('href', '/vendedor')
    })

    it('muestra el nombre de la imagen elegida con el selector de archivos', async () => {
        const { container } = abrir()
        const archivo = new File(['x'], 'tomates.png', { type: 'image/png' })
        await userEvent.upload(container.querySelector('input[type="file"]') as HTMLInputElement, archivo)
        expect(screen.getByText('tomates.png')).toBeInTheDocument()
    })

    describe('arrastrar y soltar imagen', () => {
        const zona = (contenedor: HTMLElement) => contenedor.querySelector('label.publicar-imagen') as HTMLElement

        it('resalta la zona al arrastrar encima y la quita al salir', () => {
            const { container } = abrir()
            fireEvent.dragOver(zona(container))
            expect(zona(container)).toHaveClass('publicar-imagen-activa')
            fireEvent.dragLeave(zona(container))
            expect(zona(container)).not.toHaveClass('publicar-imagen-activa')
        })

        it('acepta una imagen soltada', () => {
            const { container } = abrir()
            const archivo = new File(['x'], 'mora.jpg', { type: 'image/jpeg' })
            fireEvent.drop(zona(container), { dataTransfer: { files: [archivo] } })
            expect(screen.getByText('mora.jpg')).toBeInTheDocument()
        })

        it('rechaza un archivo que no es imagen', () => {
            const { container } = abrir()
            const archivo = new File(['x'], 'informe.pdf', { type: 'application/pdf' })
            fireEvent.drop(zona(container), { dataTransfer: { files: [archivo] } })
            expect(screen.queryByText('informe.pdf')).not.toBeInTheDocument()
            expect(screen.getByText('Arrastra una imagen aquí o selecciona un archivo')).toBeInTheDocument()
        })

        it('no falla si se suelta sin archivos', () => {
            const { container } = abrir()
            fireEvent.drop(zona(container), { dataTransfer: { files: [] } })
            expect(screen.getByText('Arrastra una imagen aquí o selecciona un archivo')).toBeInTheDocument()
        })
    })
})
