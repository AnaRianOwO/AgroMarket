import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App.tsx'

// Aqui solo se prueba el enrutamiento: las paginas se reemplazan por versiones simples.
vi.mock('./components/PiePagina.tsx', () => ({ PiePagina: () => <footer>Pie de página</footer> }))
vi.mock('./pages/Inicio.tsx', () => ({ Inicio: () => <h1>Página Inicio</h1> }))
vi.mock('./pages/IniciarSesion.tsx', () => ({ IniciarSesion: () => <h1>Página Iniciar sesión</h1> }))
vi.mock('./pages/CrearCuenta.tsx', () => ({ CrearCuenta: () => <h1>Página Crear cuenta</h1> }))
vi.mock('./pages/ExplorarProductos.tsx', () => ({ ExplorarProductos: () => <h1>Página Explorar productos</h1> }))
vi.mock('./pages/DetalleProducto.tsx', () => ({ DetalleProducto: () => <h1>Página Detalle producto</h1> }))
vi.mock('./pages/MisPedidos.tsx', () => ({ MisPedidos: () => <h1>Página Mis pedidos</h1> }))
vi.mock('./pages/PanelVendedor.tsx', () => ({ PanelVendedor: () => <h1>Página Panel vendedor</h1> }))
vi.mock('./pages/PublicarProducto.tsx', () => ({ PublicarProducto: () => <h1>Página Publicar producto</h1> }))

const rutas: [string, string][] = [
    ['/', 'Página Inicio'],
    ['/productos', 'Página Explorar productos'],
    ['/productos/123', 'Página Detalle producto'],
    ['/iniciar-sesion', 'Página Iniciar sesión'],
    ['/crear-cuenta', 'Página Crear cuenta'],
    ['/comprador', 'Página Mis pedidos'],
    ['/vendedor', 'Página Panel vendedor'],
    ['/vendedor/publicar', 'Página Publicar producto'],
]

describe('App: enrutamiento', () => {
    it.each(rutas)('en la ruta %s muestra "%s"', (ruta, texto) => {
        window.history.pushState({}, '', ruta)
        render(<App/>)
        expect(screen.getByText(texto)).toBeInTheDocument()
    })

    it('muestra el pie de página en todas las rutas', () => {
        window.history.pushState({}, '', '/productos')
        render(<App/>)
        expect(screen.getByText('Pie de página')).toBeInTheDocument()
    })

    it('no muestra ninguna pagina cuando la ruta no existe', () => {
        window.history.pushState({}, '', '/ruta-inexistente')
        render(<App/>)
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    })
})
