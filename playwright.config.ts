import { defineConfig, devices } from '@playwright/test'

// Configuracion de las pruebas E2E (de extremo a extremo): un navegador real usa la aplicacion.
export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    reporter: [['list'], ['html', { open: 'never' }]],   // el reporte queda en la carpeta playwright-report

    use: {
        baseURL: 'http://localhost:5173',
        screenshot: 'only-on-failure',   // si una prueba falla, guarda una captura de pantalla
        trace: 'retain-on-failure',
    },

    projects: [
        // channel: 'chrome' usa el Google Chrome que ya esta instalado en el computador.
        { name: 'escritorio', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
        { name: 'celular',    use: { ...devices['Pixel 7'], channel: 'chrome' } },
    ],

    // Playwright enciende la aplicacion antes de probar y la apaga al terminar.
    webServer: {
        command: 'npm run dev -- --port 5173 --strictPort',
        url: 'http://localhost:5173',
        reuseExistingServer: true,
    },
})
