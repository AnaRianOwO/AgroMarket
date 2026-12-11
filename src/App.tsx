import { BrowserRouter, Routes, Route } from 'react-router'
import { PiePagina } from './components/PiePagina.tsx'
import { Inicio } from './pages/Inicio.tsx'
import { IniciarSesion } from './pages/IniciarSesion.tsx'
import { CrearCuenta } from './pages/CrearCuenta.tsx'
import { ExplorarProductos } from './pages/ExplorarProductos.tsx'
import { DetalleProducto } from './pages/DetalleProducto.tsx'
import { MisPedidos } from './pages/MisPedidos.tsx'
import { PanelVendedor } from './pages/PanelVendedor.tsx'
import { PublicarProducto } from './pages/PublicarProducto.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path = "/" element = {<Inicio/>}/>
        <Route path = "/productos" element = {<ExplorarProductos/>}/>
        <Route path = "/productos/:id" element = {<DetalleProducto/>}/>
        <Route path = "/iniciar-sesion" element = {<IniciarSesion/>}/>
        <Route path = "/crear-cuenta" element = {<CrearCuenta/>}/>
        <Route path = "/comprador" element = {<MisPedidos/>}/>
        <Route path = "/vendedor" element = {<PanelVendedor/>}/>
        <Route path = "/vendedor/publicar" element = {<PublicarProducto/>}/>
      </Routes>
      <PiePagina/>
    </BrowserRouter>
  )
}
