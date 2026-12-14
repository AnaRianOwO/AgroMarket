import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter, Routes, Route, useLocation } from 'react-router'

// Muestra en pantalla la ruta actual, para comprobar que una pagina navego bien.
function RutaActual() {
    const { pathname } = useLocation()
    return <p data-testid = "ruta-actual">{pathname}</p>
}

// Dibuja un componente dentro de un enrutador en memoria (sin navegador real).
export function renderConRuta(ui: ReactElement, ruta = '/') {
    return render(
        <MemoryRouter initialEntries = {[ruta]}>
            {ui}
            <RutaActual/>
        </MemoryRouter>
    )
}

// Igual que renderConRuta, pero para paginas que leen parametros de la URL (ej. /productos/:id).
export function renderPagina(ui: ReactElement, patron: string, ruta: string) {
    return render(
        <MemoryRouter initialEntries = {[ruta]}>
            <Routes>
                <Route path = {patron} element = {ui}/>
                <Route path = "*" element = {<RutaActual/>}/>
            </Routes>
        </MemoryRouter>
    )
}
