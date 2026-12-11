import {Botones} from './Botones.tsx'

export function Portada() {
    return (
        <section className = "portada">
            <div className = "portada-texto">
                <p className = "portada-etiqueta">Del campo a tu mesa</p>
                <h2>Productos frescos, directamente de quienes los cultivan.</h2>
                <p className = "portada-descripcion">
                    Conecta con productores locales y encuentra alimentos de tu región en un solo lugar.
                </p>
                <Botones to = "/productos">Explorar productos</Botones>
            </div>
            <div className = "portada-imagen">
                <span>Cosecha local</span>
            </div>
        </section>
    )
}
