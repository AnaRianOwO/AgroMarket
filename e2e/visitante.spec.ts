import { test, expect } from '@playwright/test'
import { abrirMenuSiEsCelular } from './ayudas.ts'

test.describe('Visitante', () => {
    test('va del inicio al catalogo, busca un producto y lo solicita', async ({ page }) => {
        await page.goto('/')
        await expect(page.getByRole('heading', { name: 'Productos frescos, directamente de quienes los cultivan.' })).toBeVisible()

        await abrirMenuSiEsCelular(page)
        await page.getByRole('banner').getByRole('link', { name: 'Explorar productos' }).click()
        await expect(page).toHaveURL('/productos')
        await expect(page.getByText('25 productos encontrados')).toBeVisible()

        await page.getByRole('searchbox', { name: 'Buscar productos' }).fill('queso')
        await page.getByRole('button', { name: 'Buscar' }).click()
        await expect(page.getByText('1 producto encontrado')).toBeVisible()

        await page.getByRole('link', { name: 'Ver producto' }).click()
        await expect(page).toHaveURL('/productos/2')
        await expect(page.getByRole('heading', { name: 'Queso campesino' })).toBeVisible()

        await page.getByRole('button', { name: 'Agregar uno' }).click()
        await page.getByRole('button', { name: 'Solicitar producto' }).click()
        await expect(page.getByText('Solicitaste 2 kg de Queso campesino.')).toBeVisible()
    })

    test('filtra el catalogo por categoria', async ({ page }) => {
        await page.goto('/productos')

        await page.getByRole('button', { name: 'Lácteos' }).click()
        await expect(page.getByRole('article')).toHaveCount(3)
        await expect(page.getByRole('button', { name: 'Lácteos' })).toHaveAttribute('aria-pressed', 'true')

        await page.getByRole('button', { name: 'Todos' }).click()
        await expect(page.getByRole('article')).toHaveCount(25)
    })

    test('ve un aviso cuando la busqueda no tiene resultados', async ({ page }) => {
        await page.goto('/productos')
        await page.getByRole('searchbox', { name: 'Buscar productos' }).fill('zzzz')
        await page.getByRole('searchbox', { name: 'Buscar productos' }).press('Enter')
        await expect(page.getByText('No encontramos productos con esa búsqueda.')).toBeVisible()
    })

    test('ve un aviso cuando el producto no existe', async ({ page }) => {
        await page.goto('/productos/999')
        await expect(page.getByText('No encontramos este producto.')).toBeVisible()
        await page.getByRole('link', { name: 'Volver a los productos' }).click()
        await expect(page).toHaveURL('/productos')
    })
})
