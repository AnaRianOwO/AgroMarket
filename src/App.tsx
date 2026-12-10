import { BrowserRouter, Routes, Route } from 'react-router'
import { PiePagina } from './components/PiePagina.tsx'
import { Inicio } from './pages/Inicio.tsx'
import { IniciarSesion } from './pages/IniciarSesion.tsx'
import { CrearCuenta } from './pages/CrearCuenta.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path = "/" element = {<Inicio/>}/>
        <Route path = "/iniciar-sesion" element = {<IniciarSesion/>}/>
        <Route path = "/crear-cuenta" element = {<CrearCuenta/>}/>
      </Routes>
      <PiePagina/>
    </BrowserRouter>
  )
}
