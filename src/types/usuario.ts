/* Tipos de los usuarios de AgroMarket */

export type Rol = 'comprador' | 'vendedor'

export type Usuario = {
    nombre: string
    apellido: string
    correo: string
    contrasena: string
    rol: Rol
}
