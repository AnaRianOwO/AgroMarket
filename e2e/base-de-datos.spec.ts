import { test, expect } from '@playwright/test'
import { comprador, iniciarSesion, vendedor } from './ayudas.ts'

// Cada prueba empieza con un navegador limpio, es decir, con la base de datos en sus datos iniciales.
test.describe('Base de datos local', () => {
    test('el pedido del comprador llega a "Mis pedidos" y al panel del vendedor', async ({ page }) => {
        await page.goto('/productos/1')   // Tomate chonto, de la vendedora de prueba
        await page.getByRole('button', { name: 'Agregar uno' }).click()
        await page.getByRole('button', { name: 'Agregar uno' }).click()
        await page.getByRole('button', { name: 'Solicitar producto' }).click()
        await expect(page.getByText('Solicitaste 3 kg de Tomate chonto.')).toBeVisible()

        await iniciarSesion(page, comprador)
        const pedidoNuevo = page.getByRole('row').nth(1)   // la fila 0 es el encabezado
        await expect(pedidoNuevo).toContainText('Tomate chonto')
        await expect(pedidoNuevo).toContainText('3 kg')
        await expect(pedidoNuevo).toContainText('Pendiente')
        await expect(page.getByRole('row')).toHaveCount(13 + 1)   // antes eran 12

        await iniciarSesion(page, vendedor)
        const solicitudNueva = page.getByRole('row').nth(1)
        await expect(solicitudNueva).toContainText('Andres Gomez')
        await expect(solicitudNueva).toContainText('Tomate chonto')
    })

    test('el producto que publica el vendedor queda en el catalogo despues de recargar', async ({ page }) => {
        await iniciarSesion(page, vendedor)
        await page.getByRole('link', { name: 'Publicar producto' }).click()
        await expect(page).toHaveURL('/vendedor/publicar')

        await page.getByLabel('Nombre del producto').fill('Yogur natural')
        await page.getByLabel('Categoría').selectOption('lacteos')
        await page.getByLabel('Precio').fill('6500')
        await page.getByLabel('Cantidad disponible').fill('12')
        await page.getByLabel('Unidad de venta').selectOption('litro')
        await page.getByLabel('Descripción').fill('Yogur artesanal sin azúcar.')
        await page.getByRole('button', { name: 'Guardar producto' }).click()
        await expect(page).toHaveURL('/vendedor')

        await page.goto('/productos')
        await page.reload()
        await expect(page.getByText('26 productos encontrados')).toBeVisible()

        const tarjeta = page.getByRole('article').filter({ hasText: 'Yogur natural' })
        await expect(tarjeta).toContainText('Productora Ana María')
        await tarjeta.getByRole('link', { name: 'Ver producto' }).click()
        await expect(page).toHaveURL('/productos/26')
        await expect(page.getByText('Disponible · 12 L')).toBeVisible()
    })

    test('no guarda el producto si falta un campo obligatorio', async ({ page }) => {
        await page.goto('/vendedor/publicar')
        await page.getByLabel('Nombre del producto').fill('Producto incompleto')
        await page.getByRole('button', { name: 'Guardar producto' }).click()
        await expect(page).toHaveURL('/vendedor/publicar')   // el navegador no deja enviar el formulario

        await page.goto('/productos')
        await expect(page.getByText('25 productos encontrados')).toBeVisible()
    })
})
