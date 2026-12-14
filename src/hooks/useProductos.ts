import { useAlmacenamiento } from './useAlmacenamiento.ts'
import { siguienteId } from '../services/baseDatos.ts'
import { productos as productosIniciales } from '../data/productos.ts'
import type { Producto } from '../types/producto.ts'

// Lo que escribe el vendedor en el formulario: el id lo pone la base de datos.
export type ProductoNuevo = Omit<Producto, 'id'>

// Reune el estado y las acciones de la tabla "productos".
export function useProductos() {
    const [productos, guardar] = useAlmacenamiento<Producto>('productos', productosIniciales)

    function crearProducto(datos: ProductoNuevo) {
        const producto: Producto = { id: siguienteId(productos), ...datos }
        guardar([producto, ...productos])   // el mas nuevo queda de primero
        return producto
    }

    return { productos, crearProducto }
}
