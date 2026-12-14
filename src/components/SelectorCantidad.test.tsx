import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SelectorCantidad } from './SelectorCantidad.tsx'

describe('SelectorCantidad', () => {
    it('muestra el valor actual', () => {
        render(<SelectorCantidad id = "cantidad" valor = {4} maximo = {10} onCambiar = {vi.fn()}/>)
        expect(screen.getByText('4')).toBeInTheDocument()
    })

    it('pide un valor mayor al agregar y uno menor al quitar', async () => {
        const alCambiar = vi.fn()
        render(<SelectorCantidad id = "cantidad" valor = {4} maximo = {10} onCambiar = {alCambiar}/>)

        await userEvent.click(screen.getByRole('button', { name: 'Agregar uno' }))
        expect(alCambiar).toHaveBeenLastCalledWith(5)

        await userEvent.click(screen.getByRole('button', { name: 'Quitar uno' }))
        expect(alCambiar).toHaveBeenLastCalledWith(3)
    })

    it('no deja bajar del minimo (por defecto 1)', () => {
        render(<SelectorCantidad id = "cantidad" valor = {1} maximo = {10} onCambiar = {vi.fn()}/>)
        expect(screen.getByRole('button', { name: 'Quitar uno' })).toBeDisabled()
    })

    it('no deja subir del maximo', () => {
        render(<SelectorCantidad id = "cantidad" valor = {10} maximo = {10} onCambiar = {vi.fn()}/>)
        expect(screen.getByRole('button', { name: 'Agregar uno' })).toBeDisabled()
    })

    it('respeta un minimo personalizado', () => {
        render(<SelectorCantidad id = "cantidad" valor = {0} minimo = {0} maximo = {5} onCambiar = {vi.fn()}/>)
        expect(screen.getByRole('button', { name: 'Quitar uno' })).toBeDisabled()
        expect(screen.getByRole('button', { name: 'Agregar uno' })).toBeEnabled()
    })
})
