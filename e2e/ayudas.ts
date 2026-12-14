import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'

export const comprador = { correo: 'comprador@gmail.com', contrasena: '123456789' }
export const vendedor = { correo: 'vendedor@gmail.com', contrasena: '123456789' }

export async function iniciarSesion(pagina: Page, usuario: { correo: string, contrasena: string }) {
    await pagina.goto('/iniciar-sesion')
    await pagina.getByLabel('Correo electrónico').fill(usuario.correo)
    await pagina.getByLabel('Contraseña').fill(usuario.contrasena)
    await pagina.getByRole('button', { name: 'Iniciar sesión' }).click()
}

// En celular los enlaces estan dentro del menu de hamburguesa: hay que abrirlo primero.
export async function abrirMenuSiEsCelular(pagina: Page) {
    const boton = pagina.getByRole('button', { name: 'Abrir menú' })
    if (await boton.isVisible()) {
        await boton.click()
        await expect(pagina.getByRole('button', { name: 'Cerrar menú' })).toBeVisible()
    }
}
