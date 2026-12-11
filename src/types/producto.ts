/* Tipos de los productos de AgroMarket */

export type Categoria = 'frutas-verduras' | 'lacteos' | 'granos' | 'otros'

export type Unidad = 'kg' | 'unidad' | 'litro' | 'cubeta' | 'libra'

export type Producto = {
    id: number
    nombre: string
    productor: string
    precio: number        // en pesos, sin formato: 4500
    unidad: Unidad        // en que se vende: kg, unidad, litro...
    disponible: number    // cantidad disponible, en la misma unidad
    categoria: Categoria
    descripcion: string
}
