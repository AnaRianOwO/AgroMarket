import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Botones } from '../components/Botones.tsx'
import { PanelBienvenida } from '../components/PanelBienvenida.tsx'
import { usuarios } from '../data/usuarios.ts'
import '../styles/autenticacion.css'

export function IniciarSesion() {
    const navegar = useNavigate()
    const [error, setError] = useState('')

    function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault()

        const datos = new FormData(evento.currentTarget)
        const correo = String(datos.get('correo')).trim().toLowerCase()
        const contrasena = String(datos.get('contrasena'))

        const usuario = usuarios.find((u) => u.correo === correo && u.contrasena === contrasena)

        if (!usuario) {
            setError('El correo o la contraseña no son correctos.')
            return
        }

        navegar(usuario.rol === 'vendedor' ? '/vendedor' : '/comprador')
    }

    return (
        <main className = "autenticacion">
            <PanelBienvenida/>

            <section className = "autenticacion-contenido">
                <form className = "autenticacion-formulario" onSubmit = {manejarEnvio}>
                    <h1>Bienvenido de nuevo</h1>
                    <p className = "autenticacion-subtitulo">Ingresa a tu cuenta para continuar.</p>

                    <label htmlFor = "correo">Correo electrónico</label>
                    <input id = "correo" name = "correo" type = "email" placeholder = "nombre@correo.com" autoComplete = "email" required/>

                    <label htmlFor = "contrasena">Contraseña</label>
                    <input id = "contrasena" name = "contrasena" type = "password" autoComplete = "current-password" required/>
                    <a href = "#" className = "autenticacion-olvido">¿Olvidaste tu contraseña?</a>

                    {error && <p className = "autenticacion-error" role = "alert">{error}</p>}

                    <Botones type = "submit">Iniciar sesión</Botones>

                    <p className = "autenticacion-enlace">
                        <Link to = "/crear-cuenta">¿Aún no tienes cuenta? Crear una cuenta</Link>
                    </p>

                    <p className = "autenticacion-nota">Al registrarte podrás elegir: Comprador o Vendedor</p>
                </form>
            </section>
        </main>
    )
}
