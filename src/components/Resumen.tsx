type Dato = {
    valor: number
    texto: string
    destacado?: boolean   
}

type ResumenProps = {
    datos: Dato[]
}

export function Resumen({ datos }: ResumenProps) {
    return (
        <dl className = "resumen">
            {datos.map((dato) => (
                <div key = {dato.texto}>
                    <dt>{dato.texto}</dt>
                    <dd className = {dato.destacado ? 'resumen-valor resumen-valor-destacado' : 'resumen-valor'}>
                        {String(dato.valor).padStart(2, '0')}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
