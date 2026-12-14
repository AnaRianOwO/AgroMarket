import { describe, it, expect } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useUsuarios } from './useUsuarios.ts'
import type { Usuario } from '../types/usuario.ts'

const laura: Usuario = { nombre: 'Laura', apellido: 'Mejía', correo: 'laura@correo.com', contrasena: 'clave1234', rol: 'comprador' }

describe('useUsuarios', () => {
    it('encuentra a un usuario con su correo y contrasena', () => {
        const { result } = renderHook(() => useUsuarios())
        expect(result.current.buscarUsuario('vendedor@gmail.com', '123456789')?.rol).toBe('vendedor')
    })

    it('ignora mayusculas y espacios en el correo', () => {
        const { result } = renderHook(() => useUsuarios())
        expect(result.current.buscarUsuario('  COMPRADOR@Gmail.com ', '123456789')?.nombre).toBe('Andres')
    })

    it('no encuentra a nadie si la contrasena no coincide', () => {
        const { result } = renderHook(() => useUsuarios())
        expect(result.current.buscarUsuario('vendedor@gmail.com', 'otra')).toBeUndefined()
    })

    it('registra una cuenta nueva y despues permite encontrarla', () => {
        const { result } = renderHook(() => useUsuarios())

        let registrado = false
        act(() => { registrado = result.current.registrarUsuario({ ...laura, correo: ' Laura@Correo.com ' }) })

        expect(registrado).toBe(true)
        expect(result.current.usuarios).toHaveLength(3)
        expect(result.current.buscarUsuario('laura@correo.com', 'clave1234')).toMatchObject({ nombre: 'Laura', correo: 'laura@correo.com' })
    })

    it('rechaza un correo que ya tiene cuenta, sin importar mayusculas', () => {
        const { result } = renderHook(() => useUsuarios())

        let registrado = true
        act(() => { registrado = result.current.registrarUsuario({ ...laura, correo: 'VENDEDOR@gmail.com' }) })

        expect(registrado).toBe(false)
        expect(result.current.usuarios).toHaveLength(2)
    })
})
