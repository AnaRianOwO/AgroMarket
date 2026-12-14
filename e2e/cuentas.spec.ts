import { test, expect } from '@playwright/test'
import { abrirMenuSiEsCelular, comprador, iniciarSesion, vendedor } from './ayudas.ts'

test.describe('Cuentas de usuario', () => {
    test('el comprador inicia sesion, ve sus pedidos y cierra sesion', async ({ page }) => {
        await iniciarSesion(page, comprador)
        await expect(page).toHaveURL('/comprador')
        await expect(page.getByRole('heading', { name: 'Mis pedidos' })).toBeVisible()
        await expect(page.getByRole('row')).toHaveCount(12 + 1)   // 12 pedidos + encabezado

        await abrirMenuSiEsCelular(page)
        await page.getByRole('button', { name: 'Cerrar sesión' }).click()
        await expect(page).toHaveURL('/iniciar-sesion')
    })

    test('el vendedor inicia sesion y llega a su panel', async ({ page }) => {
        await iniciarSesion(page, vendedor)
        await expect(page).toHaveURL('/vendedor')
        await expect(page.getByRole('heading', { name: 'Gestiona tu producción' })).toBeVisible()
    })

    test('no deja entrar con una contraseña equivocada', async ({ page }) => {
        await iniciarSesion(page, { correo: comprador.correo, contrasena: 'clave-equivocada' })
        await expect(page.getByRole('alert')).toHaveText('El correo o la contraseña no son correctos.')
        await expect(page).toHaveURL('/iniciar-sesion')
    })

    test('una persona crea su cuenta y entra con ella, incluso despues de recargar', async ({ page }) => {
        await page.goto('/crear-cuenta')
        await page.getByLabel('Nombre').fill('Laura')
        await page.getByLabel('Apellido').fill('Mejía')
        await page.getByLabel('Correo electrónico').fill('laura@correo.com')
        await page.getByLabel('Contraseña').fill('clave1234')
        await page.getByLabel('Vendedor').check()
        await page.getByRole('button', { name: 'Crear cuenta' }).click()
        await expect(page).toHaveURL('/iniciar-sesion')

        await page.reload()   // la cuenta sigue en la base de datos local
        await page.getByLabel('Correo electrónico').fill('laura@correo.com')
        await page.getByLabel('Contraseña').fill('clave1234')
        await page.getByRole('button', { name: 'Iniciar sesión' }).click()
        await expect(page).toHaveURL('/vendedor')
    })

    test('no deja crear dos cuentas con el mismo correo', async ({ page }) => {
        await page.goto('/crear-cuenta')
        await page.getByLabel('Nombre').fill('Otro')
        await page.getByLabel('Apellido').fill('Andres')
        await page.getByLabel('Correo electrónico').fill(comprador.correo)
        await page.getByLabel('Contraseña').fill('clave1234')
        await page.getByLabel('Comprador').check()
        await page.getByRole('button', { name: 'Crear cuenta' }).click()

        await expect(page.getByRole('alert')).toHaveText('Ya existe una cuenta con ese correo.')
        await expect(page).toHaveURL('/crear-cuenta')
    })
})
