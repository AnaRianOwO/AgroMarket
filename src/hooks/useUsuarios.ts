import { useAlmacenamiento } from './useAlmacenamiento.ts'
import { usuarios as usuariosIniciales } from '../data/usuarios.ts'
import type { Usuario } from '../types/usuario.ts'

// El correo se guarda y se compara siempre igual: sin espacios y en minusculas.
function limpiarCorreo(correo: string) {
    return correo.trim().toLowerCase()
}

// Reune el estado y las acciones de la tabla "usuarios".
export function useUsuarios() {
    const [usuarios, guardar] = useAlmacenamiento<Usuario>('usuarios', usuariosIniciales)

    // Devuelve el usuario si el correo y la contraseña coinciden.
    function buscarUsuario(correo: string, contrasena: string) {
        return usuarios.find((u) => u.correo === limpiarCorreo(correo) && u.contrasena === contrasena)
    }

    // Devuelve false (y no guarda) si ya hay una cuenta con ese correo.
    function registrarUsuario(datos: Usuario) {
        const correo = limpiarCorreo(datos.correo)
        if (usuarios.some((u) => u.correo === correo)) return false

        guardar([...usuarios, { ...datos, correo }])
        return true
    }

    return { usuarios, buscarUsuario, registrarUsuario }
}
