import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConRuta } from '../test/utils.tsx'
import { Botones } from './Botones.tsx'

describe('Botones', () => {
    it('muestra un enlace cuando recibe la propiedad "to"', () => {
        renderConRuta(<Botones to = "/productos">Ver todo</Botones>)
        expect(screen.getByRole('link', { name: 'Ver todo' })).toHaveAttribute('href', '/productos')
    })

    it('muestra un boton de tipo "button" por defecto', () => {
        renderConRuta(<Botones>Guardar</Botones>)
        expect(screen.getByRole('button', { name: 'Guardar' })).toHaveAttribute('type', 'button')
    })

    it('respeta el tipo "submit" cuando se indica', () => {
        renderConRuta(<Botones type = "submit">Enviar</Botones>)
        expect(screen.getByRole('button', { name: 'Enviar' })).toHaveAttribute('type', 'submit')
    })

    it('ejecuta onClick al hacer clic', async () => {
        const alHacerClic = vi.fn()
        renderConRuta(<Botones onClick = {alHacerClic}>Solicitar</Botones>)
        await userEvent.click(screen.getByRole('button', { name: 'Solicitar' }))
        expect(alHacerClic).toHaveBeenCalledTimes(1)
    })
})
