import type { Categoria, Unidad } from '../types/producto.ts'
import type { EstadoPedido } from '../types/pedido.ts'

/* Nombre que se muestra de cada categoria */
export const nombresCategoria: Record<Categoria, string> = {
    'frutas-verduras': 'Frutas y verduras',
    'lacteos': 'Lácteos',
    'granos': 'Granos',
    'otros': 'Otros',
}

/* Cada unidad escrita corta (tarjeta) y larga (detalle) */
export const nombresUnidad: Record<Unidad, { corta: string, larga: string }> = {
    kg:     { corta: 'kg',     larga: 'kilogramo' },
    unidad: { corta: 'und',    larga: 'unidad' },
    litro:  { corta: 'L',      larga: 'litro' },
    cubeta: { corta: 'cubeta', larga: 'cubeta (30 und)' },
    libra:  { corta: 'lb',     larga: 'libra' },
}

/* 4500 → "$4.500" */
export function formatearPrecio(precio: number) {
    return '$' + precio.toLocaleString('es-CO')
}

/* Nombre que se muestra de cada estado de pedido */
export const nombresEstado: Record<EstadoPedido, string> = {
    pendiente: 'Pendiente',
    aceptado: 'Aceptado',
    rechazado: 'Rechazado',
}

const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

/* "2026-11-02" → "02 nov 2026" */
export function formatearFecha(fecha: string) {
    const [anio, mes, dia] = fecha.split('-')
    return `${dia} ${meses[Number(mes) - 1]} ${anio}`
}
