import type { Usuario } from '../types/usuario.ts'

/*
  Usuarios de prueba para probar el inicio de sesion.
*/
export const usuarios: Usuario[] = [
    { nombre: 'Andres',    apellido: 'Gomez',  correo: 'comprador@gmail.com', contrasena: '123456789', rol: 'comprador' },
    { nombre: 'Ana María', apellido: 'Rincón', correo: 'vendedor@gmail.com',  contrasena: '123456789', rol: 'vendedor' },
]


export const compradorDePrueba = 'Andres Gomez'
export const productorDePrueba = 'Productora Ana María'
