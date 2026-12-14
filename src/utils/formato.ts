import type { Categoria, Unidad } from '../types/producto.ts'
import type { EstadoPedido } from '../types/pedido.ts'

export const nombresCategoria: Record<Categoria, string> = {
    'frutas-verduras': 'Frutas y verduras',
    'lacteos': 'Lácteos',
    'granos': 'Granos',
    'otros': 'Otros',
}

export const nombresUnidad: Record<Unidad, { corta: string, larga: string }> = {
    kg:     { corta: 'kg',     larga: 'kilogramo' },
    unidad: { corta: 'und',    larga: 'unidad' },
    litro:  { corta: 'L',      larga: 'litro' },
    cubeta: { corta: 'cubeta', larga: 'cubeta (30 und)' },
    libra:  { corta: 'lb',     larga: 'libra' },
}


export function formatearPrecio(precio: number) {
    return '$' + precio.toLocaleString('es-CO')
}

export const nombresEstado: Record<EstadoPedido, string> = {
    pendiente: 'Pendiente',
    aceptado: 'Aceptado',
    rechazado: 'Rechazado',
}

const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']


export function formatearFecha(fecha: string) {
    const [anio, mes, dia] = fecha.split('-')
    return `${dia} ${meses[Number(mes) - 1]} ${anio}`
}

// La fecha de hoy en el formato de la base de datos: "AAAA-MM-DD".
export function fechaDeHoy(hoy = new Date()) {
    const mes = String(hoy.getMonth() + 1).padStart(2, '0')
    const dia = String(hoy.getDate()).padStart(2, '0')
    return `${hoy.getFullYear()}-${mes}-${dia}`
}
