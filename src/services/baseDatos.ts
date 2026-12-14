/*
  Base de datos local de AgroMarket.

  No hay servidor: los datos se guardan en el navegador (localStorage).
  Cada "tabla" es una clave que guarda una lista en formato JSON:

      agromarket:productos  ->  [ { id: 1, nombre: 'Tomate chonto', ... }, ... ]
      agromarket:pedidos    ->  [ { id: 13, comprador: 'María López', ... }, ... ]
      agromarket:usuarios   ->  [ { nombre: 'Andres', correo: '...', ... }, ... ]

  La primera vez la tabla no existe, asi que se usan los datos iniciales de src/data.
*/

export type Tabla = 'productos' | 'pedidos' | 'usuarios'

const PREFIJO = 'agromarket:'

// Lee una tabla. Si no existe o esta dañada devuelve los datos iniciales.
export function leerTabla<Fila>(tabla: Tabla, iniciales: Fila[]): Fila[] {
    try {
        const guardado = localStorage.getItem(PREFIJO + tabla)
        if (guardado === null) return iniciales

        const filas: unknown = JSON.parse(guardado)
        return Array.isArray(filas) ? filas as Fila[] : iniciales
    } catch {
        return iniciales
    }
}

// Guarda la tabla completa. Devuelve false si el navegador no dejo guardar.
export function guardarTabla<Fila>(tabla: Tabla, filas: Fila[]): boolean {
    try {
        localStorage.setItem(PREFIJO + tabla, JSON.stringify(filas))
        return true
    } catch {
        return false
    }
}

// Borra todas las tablas: la aplicacion vuelve a los datos iniciales.
export function reiniciarBaseDatos() {
    const tablas: Tabla[] = ['productos', 'pedidos', 'usuarios']
    for (const tabla of tablas) {
        localStorage.removeItem(PREFIJO + tabla)
    }
}

// Calcula el id de una fila nueva: el mayor que exista + 1.
export function siguienteId(filas: { id: number }[]): number {
    return Math.max(0, ...filas.map((fila) => fila.id)) + 1
}
