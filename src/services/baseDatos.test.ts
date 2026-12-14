import { describe, it, expect, vi, afterEach } from 'vitest'
import { guardarTabla, leerTabla, reiniciarBaseDatos, siguienteId } from './baseDatos.ts'

// Pruebas unitarias: funciones puras de la base de datos, sin pantalla.
describe('leerTabla', () => {
    it('devuelve los datos iniciales cuando la tabla todavia no existe', () => {
        const iniciales = [{ id: 1, nombre: 'Tomate' }]
        expect(leerTabla('productos', iniciales)).toBe(iniciales)
    })

    it('devuelve lo guardado en lugar de los datos iniciales', () => {
        guardarTabla('productos', [{ id: 7, nombre: 'Yuca' }])
        expect(leerTabla('productos', [{ id: 1, nombre: 'Tomate' }])).toEqual([{ id: 7, nombre: 'Yuca' }])
    })

    it('respeta una tabla vacia: no la confunde con "no existe"', () => {
        guardarTabla('pedidos', [])
        expect(leerTabla('pedidos', [{ id: 1 }])).toEqual([])
    })

    it('usa los datos iniciales si lo guardado no es JSON valido', () => {
        localStorage.setItem('agromarket:productos', '{esto no es json')
        expect(leerTabla('productos', [{ id: 1 }])).toEqual([{ id: 1 }])
    })

    it('usa los datos iniciales si lo guardado no es una lista', () => {
        localStorage.setItem('agromarket:productos', '{"id": 1}')
        expect(leerTabla('productos', [{ id: 1 }])).toEqual([{ id: 1 }])
    })
})

describe('guardarTabla', () => {
    afterEach(() => vi.restoreAllMocks())

    it('guarda cada tabla con el prefijo de la aplicacion y en formato JSON', () => {
        expect(guardarTabla('usuarios', [{ correo: 'ana@correo.com' }])).toBe(true)
        expect(localStorage.getItem('agromarket:usuarios')).toBe('[{"correo":"ana@correo.com"}]')
    })

    it('no mezcla una tabla con otra', () => {
        guardarTabla('productos', [{ id: 1 }])
        guardarTabla('pedidos', [{ id: 2 }])
        expect(leerTabla('productos', [])).toEqual([{ id: 1 }])
        expect(leerTabla('pedidos', [])).toEqual([{ id: 2 }])
    })

    it('devuelve false sin romper la aplicacion si el navegador no deja guardar', () => {
        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Sin espacio') })
        expect(guardarTabla('productos', [{ id: 1 }])).toBe(false)
    })
})

describe('reiniciarBaseDatos', () => {
    it('borra las tablas de AgroMarket y vuelve a los datos iniciales', () => {
        guardarTabla('productos', [{ id: 9 }])
        guardarTabla('pedidos', [{ id: 9 }])
        guardarTabla('usuarios', [{ correo: 'x@correo.com' }])

        reiniciarBaseDatos()

        expect(leerTabla('productos', [{ id: 1 }])).toEqual([{ id: 1 }])
        expect(leerTabla('pedidos', [])).toEqual([])
        expect(leerTabla('usuarios', [])).toEqual([])
    })

    it('no toca datos que no son de AgroMarket', () => {
        localStorage.setItem('otra-aplicacion', 'intacto')
        reiniciarBaseDatos()
        expect(localStorage.getItem('otra-aplicacion')).toBe('intacto')
    })
})

describe('siguienteId', () => {
    it('devuelve el id mas alto + 1, aunque las filas esten desordenadas', () => {
        expect(siguienteId([{ id: 3 }, { id: 25 }, { id: 7 }])).toBe(26)
    })

    it('empieza en 1 cuando la tabla esta vacia', () => {
        expect(siguienteId([])).toBe(1)
    })
})
