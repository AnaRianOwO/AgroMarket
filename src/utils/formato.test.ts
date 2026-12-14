import { describe, it, expect } from 'vitest'
import { fechaDeHoy, formatearFecha, formatearPrecio, nombresCategoria, nombresEstado, nombresUnidad } from './formato.ts'

describe('formatearPrecio', () => {
    it('agrega el signo $ y el separador de miles', () => {
        // Preparar / Actuar
        const resultado = formatearPrecio(18000)
        // Comprobar
        expect(resultado).toMatch(/^\$18[.,\s]?000$/)
    })

    it('muestra un precio pequeno sin separador', () => {
        expect(formatearPrecio(500)).toBe('$500')
    })

    it('muestra el cero como $0', () => {
        expect(formatearPrecio(0)).toBe('$0')
    })
})

describe('formatearFecha', () => {
    it('convierte AAAA-MM-DD a "dd mes aaaa"', () => {
        expect(formatearFecha('2026-11-04')).toBe('04 nov 2026')
    })

    it('usa la abreviatura correcta en enero y en diciembre (limites del ano)', () => {
        expect(formatearFecha('2026-01-15')).toBe('15 ene 2026')
        expect(formatearFecha('2026-12-31')).toBe('31 dic 2026')
    })
})

describe('fechaDeHoy', () => {
    it('devuelve la fecha en formato AAAA-MM-DD', () => {
        expect(fechaDeHoy(new Date(2026, 11, 13))).toBe('2026-12-13')
    })

    it('completa con cero los meses y dias de un solo digito', () => {
        expect(fechaDeHoy(new Date(2026, 0, 5))).toBe('2026-01-05')
    })

    it('su resultado se puede mostrar con formatearFecha', () => {
        expect(formatearFecha(fechaDeHoy(new Date(2026, 2, 9)))).toBe('09 mar 2026')
    })
})

describe('diccionarios de nombres', () => {
    it('traduce cada categoria a su nombre visible', () => {
        expect(nombresCategoria['frutas-verduras']).toBe('Frutas y verduras')
        expect(nombresCategoria.lacteos).toBe('Lácteos')
    })

    it('trae la forma corta y larga de cada unidad', () => {
        expect(nombresUnidad.kg).toEqual({ corta: 'kg', larga: 'kilogramo' })
        expect(nombresUnidad.cubeta.larga).toBe('cubeta (30 und)')
    })

    it('traduce cada estado de pedido', () => {
        expect(nombresEstado.pendiente).toBe('Pendiente')
        expect(nombresEstado.aceptado).toBe('Aceptado')
        expect(nombresEstado.rechazado).toBe('Rechazado')
    })
})
