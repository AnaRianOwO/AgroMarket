import { describe, it, expect } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.tsx'

async function iniciarSesion(correo: string, contrasena: string) {
    await userEvent.type(screen.getByLabelText('Correo electrónico'), correo)
    await userEvent.type(screen.getByLabelText('Contraseña'), contrasena)
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
}

// Abre la aplicacion completa en una ruta, como si se escribiera la direccion en el navegador.
function abrirApp(ruta: string) {
    window.history.pushState({}, '', ruta)
    return render(<App/>)
}

// Pruebas de integracion: varias paginas y componentes reales funcionando juntos.
describe('Flujos completos de AgroMarket', () => {
    it('un visitante puede ir del inicio al catalogo, abrir un producto y solicitarlo', async () => {
        window.history.pushState({}, '', '/')
        render(<App/>)

        await userEvent.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Explorar productos' }))
        expect(await screen.findByRole('heading', { name: 'Explora productos locales' })).toBeInTheDocument()

        await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'queso')
        await userEvent.click(screen.getByRole('button', { name: 'Buscar' }))
        expect(screen.getByText('1 producto encontrado')).toBeInTheDocument()

        await userEvent.click(screen.getByRole('link', { name: /ver producto/i }))
        expect(await screen.findByRole('heading', { name: 'Queso campesino' })).toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar producto' }))
        expect(screen.getByText('Solicitaste 2 kg de Queso campesino.')).toBeInTheDocument()
    })

    it('un vendedor inicia sesion y llega a su panel', async () => {
        window.history.pushState({}, '', '/iniciar-sesion')
        render(<App/>)

        await userEvent.type(screen.getByLabelText('Correo electrónico'), 'vendedor@gmail.com')
        await userEvent.type(screen.getByLabelText('Contraseña'), '123456789')
        await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

        expect(await screen.findByRole('heading', { name: 'Gestiona tu producción' })).toBeInTheDocument()
    })

    it('un comprador inicia sesion, ve sus pedidos y cierra sesion', async () => {
        window.history.pushState({}, '', '/iniciar-sesion')
        render(<App/>)

        await userEvent.type(screen.getByLabelText('Correo electrónico'), 'comprador@gmail.com')
        await userEvent.type(screen.getByLabelText('Contraseña'), '123456789')
        await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
        expect(await screen.findByRole('heading', { name: 'Mis pedidos' })).toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: /cerrar sesión/i }))
        expect(await screen.findByRole('heading', { name: 'Bienvenido de nuevo' })).toBeInTheDocument()
    })
})

// Pruebas de integracion con la base de datos local: paginas + hooks + localStorage.
describe('Flujos que guardan en la base de datos', () => {
    it('una persona crea su cuenta y despues inicia sesion con ella', async () => {
        abrirApp('/crear-cuenta')

        await userEvent.type(screen.getByLabelText('Nombre'), 'Laura')
        await userEvent.type(screen.getByLabelText('Apellido'), 'Mejía')
        await userEvent.type(screen.getByLabelText('Correo electrónico'), 'laura@correo.com')
        await userEvent.type(screen.getByLabelText('Contraseña'), 'clave1234')
        await userEvent.click(screen.getByLabelText('Vendedor'))
        await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))
        expect(await screen.findByRole('heading', { name: 'Bienvenido de nuevo' })).toBeInTheDocument()

        await iniciarSesion('laura@correo.com', 'clave1234')
        expect(await screen.findByRole('heading', { name: 'Gestiona tu producción' })).toBeInTheDocument()
    })

    it('el producto que solicita el comprador aparece en "Mis pedidos"', async () => {
        abrirApp('/productos/23')   // Cuajada: el comprador de prueba no la ha pedido antes
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar producto' }))
        cleanup()

        abrirApp('/comprador')
        const fila = screen.getByRole('row', { name: /Cuajada/ })
        expect(fila).toHaveTextContent('1 kg')
        expect(fila).toHaveTextContent('Pendiente')
        expect(screen.getByText('Pendientes').nextElementSibling).toHaveTextContent('04')   // antes eran 3
    })

    it('el vendedor ve en su panel la solicitud que hizo el comprador', async () => {
        abrirApp('/productos/1')   // Tomate chonto: producto de la vendedora de prueba
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar producto' }))
        cleanup()

        abrirApp('/vendedor')
        const filas = screen.getAllByRole('row')
        expect(filas[1]).toHaveTextContent('Andres Gomez')   // la mas reciente queda de primera
        expect(filas[1]).toHaveTextContent('Tomate chonto')
        expect(screen.getByText('Pedidos pendientes').nextElementSibling).toHaveTextContent('04')   // antes eran 3
    })

    it('el producto que publica el vendedor queda en su panel y en el catalogo, incluso al recargar', async () => {
        abrirApp('/vendedor/publicar')

        await userEvent.type(screen.getByLabelText('Nombre del producto'), 'Yogur natural')
        await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'lacteos')
        await userEvent.type(screen.getByLabelText('Precio'), '6500')
        await userEvent.type(screen.getByLabelText('Cantidad disponible'), '12')
        await userEvent.selectOptions(screen.getByLabelText('Unidad de venta'), 'litro')
        await userEvent.type(screen.getByLabelText('Descripción'), 'Yogur artesanal sin azúcar.')
        await userEvent.click(screen.getByRole('button', { name: 'Guardar producto' }))

        expect(await screen.findByRole('heading', { name: 'Gestiona tu producción' })).toBeInTheDocument()
        expect(screen.getByText('Productos publicados').nextElementSibling).toHaveTextContent('05')   // antes eran 4
        cleanup()   // se "cierra" la pagina: lo unico que queda es la base de datos

        abrirApp('/productos')
        expect(screen.getByText('26 productos encontrados')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'Lácteos' }))
        expect(screen.getByRole('heading', { name: 'Yogur natural' })).toBeInTheDocument()

        await userEvent.click(within(screen.getByRole('heading', { name: 'Yogur natural' }).closest('article')!).getByRole('link', { name: /ver producto/i }))
        expect(await screen.findByText('Disponible · 12 L')).toBeInTheDocument()
    })
})
