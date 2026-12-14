import { useState } from 'react'
import { guardarTabla, leerTabla } from '../services/baseDatos.ts'
import type { Tabla } from '../services/baseDatos.ts'

/*
  Hook de almacenamiento: funciona como useState, pero el valor vive en la base de datos local.
  - Al abrir la pagina lee la tabla (o usa los datos iniciales).
  - Al guardar escribe primero en la base de datos y despues actualiza la pantalla.
*/
export function useAlmacenamiento<Fila>(tabla: Tabla, iniciales: Fila[]) {
    const [filas, setFilas] = useState(() => leerTabla(tabla, iniciales))

    function guardar(nuevas: Fila[]) {
        guardarTabla(tabla, nuevas)
        setFilas(nuevas)
    }

    return [filas, guardar] as const
}
