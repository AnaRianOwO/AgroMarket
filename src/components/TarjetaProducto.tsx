type TarjetaProductoProps = {
    nombre: string
    productor: string
    precio: string
}

export function TarjetaProducto({ nombre, productor, precio }: TarjetaProductoProps) {
    return (
        <article className = "tarjeta-producto">
            <div className = "tarjeta-producto-imagen"></div>
            <div>
                <h3>{nombre}</h3>
                <p className = "tarjeta-producto-productor">{productor}</p>
                <p className = "tarjeta-producto-precio">{precio}</p>
                <a href = "#" className = "tarjeta-producto-enlace">
                    Ver producto <span aria-hidden = "true">→</span>
                </a>
            </div>
        </article>
    )
}
