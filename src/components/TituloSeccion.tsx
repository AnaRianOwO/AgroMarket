/* Etiqueta pequeña + titulo + descripcion, igual en todas las secciones */
type TituloSeccionProps = {
    etiqueta: string
    titulo: string
    descripcion: string
}

export function TituloSeccion({ etiqueta, titulo, descripcion }: TituloSeccionProps) {
    return (
        <div className = "titulo-seccion">
            <p className = "titulo-seccion-etiqueta">{etiqueta}</p>
            <h2>{titulo}</h2>
            <p className = "titulo-seccion-descripcion">{descripcion}</p>
        </div>
    )
}
