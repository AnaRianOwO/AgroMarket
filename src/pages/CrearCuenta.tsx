import type { SubmitEvent } from 'react'
import { Link } from 'react-router'
import { Botones } from '../components/Botones.tsx'
import { PanelBienvenida } from '../components/PanelBienvenida.tsx'
import '../styles/autenticacion.css'
import '../styles/crearCuenta.css'

export function CrearCuenta() {
    function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault()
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

                    <Botones type = "submit">Crear cuenta</Botones>

                    <p className = "autenticacion-enlace">
                        <Link to = "/iniciar-sesion">¿Ya tienes una cuenta? Inicia sesión</Link>
                    </p>
                </form>
            </section>
        </main>
    )
}
