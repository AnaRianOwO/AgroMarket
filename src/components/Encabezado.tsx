/* Titulo de la aplicacion y contador de tareas pendientes */
export function Encabezado() {
    return (
        <header className = "encabezado">
            <h1 className = "">AgroMarket</h1>
            <ul>
                <li>Inicio</li>
                <li>Explorar productos</li>
                <li>Cómo funciona</li>
            </ul>
            <div className = "encabezado-acciones">
                <button type = "button">Ingresar</button>
                <button type = "button">Crear cuenta</button>
            </div>
        </header>
    )
}