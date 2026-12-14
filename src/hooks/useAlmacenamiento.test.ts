import { describe, it, expect } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useAlmacenamiento } from './useAlmacenamiento.ts'
import { leerTabla } from '../services/baseDatos.ts'

describe('useAlmacenamiento', () => {
    it('empieza con los datos iniciales si la tabla no existe', () => {
        const { result } = renderHook(() => useAlmacenamiento('productos', [{ id: 1 }]))
        expect(result.current[0]).toEqual([{ id: 1 }])
    })

    it('al guardar actualiza la pantalla y la base de datos', () => {
        const { result } = renderHook(() => useAlmacenamiento('productos', [{ id: 1 }]))

        act(() => result.current[1]([{ id: 1 }, { id: 2 }]))

        expect(result.current[0]).toEqual([{ id: 1 }, { id: 2 }])
        expect(leerTabla('productos', [])).toEqual([{ id: 1 }, { id: 2 }])
    })

    it('recupera lo guardado al volver a abrir la pagina (persistencia)', () => {
        const primera = renderHook(() => useAlmacenamiento('productos', [{ id: 1 }]))
        act(() => primera.result.current[1]([{ id: 5 }]))
        primera.unmount()   // se "cierra" la pagina

        const segunda = renderHook(() => useAlmacenamiento('productos', [{ id: 1 }]))
        expect(segunda.result.current[0]).toEqual([{ id: 5 }])
    })
})
