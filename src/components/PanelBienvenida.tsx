import { Link } from 'react-router'

export function PanelBienvenida() {
    return (
        <section className = "autenticacion-panel">
            <Link to = "/" className = "autenticacion-logo">AgroMarket</Link>
            <div>
                <h2>El campo más cerca de tu hogar.</h2>
                <p>Una plataforma para apoyar a los productores locales y encontrar alimentos de calidad.</p>
            </div>
        </section>
    )
}
