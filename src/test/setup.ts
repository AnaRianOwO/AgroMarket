import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Despues de cada prueba se limpia la pantalla y la base de datos local,
// para que las pruebas sean independientes entre si.
afterEach(() => {
    cleanup()
    localStorage.clear()
})
