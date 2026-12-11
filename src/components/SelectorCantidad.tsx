type SelectorCantidadProps = {
    id: string                          
    valor: number
    minimo?: number
    maximo: number
    onCambiar: (nuevoValor: number) => void
}

export function SelectorCantidad({ id, valor, minimo = 1, maximo, onCambiar }: SelectorCantidadProps) {
    return (
        <div className = "selector-cantidad">
            <button
                type = "button"
                aria-label = "Quitar uno"
                onClick = {() => onCambiar(valor - 1)}
                disabled = {valor <= minimo}
            >
                −
            </button>
            <output id = {id} aria-live = "polite">{valor}</output>
            <button
                type = "button"
                aria-label = "Agregar uno"
                onClick = {() => onCambiar(valor + 1)}
                disabled = {valor >= maximo}
            >
                +
            </button>
        </div>
    )
}
