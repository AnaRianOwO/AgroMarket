/* Fila de numeros grandes con su texto, ej. "03 Pendientes" */
type Dato = {
    valor: number
    texto: string
    destacado?: boolean   // true → numero en verde
}

type ResumenProps = {
    datos: Dato[]
}

export function Resumen({ datos }: ResumenProps) {
    return (
        <dl className = "resumen">
            {datos.map((dato) => (
                <div key = {dato.texto}>
                    {/* En el HTML va primero el texto; el CSS muestra el numero arriba */}
                    <dt>{dato.texto}</dt>
                    {/* 3 → "03" */}
                    <dd className = {dato.destacado ? 'resumen-valor resumen-valor-destacado' : 'resumen-valor'}>
                        {String(dato.valor).padStart(2, '0')}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
