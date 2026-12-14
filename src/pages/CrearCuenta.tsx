import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Botones } from '../components/Botones.tsx'
import { PanelBienvenida } from '../components/PanelBienvenida.tsx'
import { useUsuarios } from '../hooks/useUsuarios.ts'
import type { Rol } from '../types/usuario.ts'
import '../styles/autenticacion.css'
import '../styles/crearCuenta.css'

export function CrearCuenta() {
    const navegar = useNavigate()
    const { registrarUsuario } = useUsuarios()
    const [error, setError] = useState('')

    function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault()
        const datos = new FormData(evento.currentTarget)

        const registrado = registrarUsuario({
            nombre: String(datos.get('nombre')).trim(),
            apellido: String(datos.get('apellido')).trim(),
            correo: String(datos.get('correo')),
            contrasena: String(datos.get('contrasena')),
            rol: datos.get('rol') as Rol,
        })

        if (!registrado) {
            setError('Ya existe una cuenta con ese correo.')
            return
        }

        navegar('/iniciar-sesion')
    }

    return (
        <main className = "autenticacion">
            <PanelBienvenida/>

            <section className = "autenticacion-contenido">
                <form className = "autenticacion-formulario" onSubmit = {manejarEnvio}>
                    <h1>Crea tu cuenta</h1>
                    <p className = "autenticacion-subtitulo">Regístrate para empezar a comprar o vender.</p>

                    <label htmlFor = "nombre">Nombre</label>
                    <input id = "nombre" name = "nombre" type = "text" placeholder = "Ej. Andres" autoComplete = "given-name" required/>

                    <label htmlFor = "apellido">Apellido</label>
                    <input id = "apellido" name = "apellido" type = "text" placeholder = "Ej. Gomez" autoComplete = "family-name" required/>

                    <label htmlFor = "correo">Correo electrónico</label>
                    <input id = "correo" name = "correo" type = "email" placeholder = "nombre@correo.com" autoComplete = "email" required/>

                    <label htmlFor = "contrasena">Contraseña</label>
                    <input id = "contrasena" name = "contrasena" type = "password" autoComplete = "new-password" required/>

                    <fieldset className = "crear-cuenta-rol">
                        <legend>Seleccione uno</legend>
                        <label>
                            Comprador
                            <input type = "radio" name = "rol" value = "comprador" required/>
                        </label>
                        <label>
                            Vendedor
                            <input type = "radio" name = "rol" value = "vendedor"/>
                        </label>
                    </fieldset>

                    {error && <p className = "autenticacion-error" role = "alert">{error}</p>}

                    <Botones type = "submit">Crear cuenta</Botones>

                    <p className = "autenticacion-enlace">
                        <Link to = "/iniciar-sesion">¿Ya tienes una cuenta? Inicia sesión</Link>
                    </p>
                </form>
            </section>
        </main>
    )
}
