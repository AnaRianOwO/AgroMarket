import { useState } from 'react'
import type { DragEvent, SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { MenuLateral } from '../components/MenuLateral.tsx'
import { TituloSeccion } from '../components/TituloSeccion.tsx'
import { Botones } from '../components/Botones.tsx'
import { productos } from '../data/productos.ts'
import { productorDePrueba } from '../data/usuarios.ts'
import { enlacesVendedor } from '../data/menus.ts'
import type { Categoria, Unidad } from '../types/producto.ts'
import { nombresCategoria, nombresUnidad } from '../utils/formato.ts'
import '../styles/panelUsuario.css'
import '../styles/publicarProducto.css'

export function PublicarProducto() {
    const navegar = useNavigate()
    const [imagen, setImagen] = useState<File | null>(null)
    const [arrastrando, setArrastrando] = useState(false)

    // Cuando se suelta una imagen sobre el recuadro
    function soltarImagen(evento: DragEvent<HTMLLabelElement>) {
        evento.preventDefault()   // evita que el navegador abra la imagen
        setArrastrando(false)
        const archivo = evento.dataTransfer.files[0]
        if (archivo && archivo.type.startsWith('image/')) {
            setImagen(archivo)
        }
    }

    function guardarProducto(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault()
        const datos = new FormData(evento.currentTarget)

        // Por ahora se agrega a la lista que esta en memoria:
        // aparece en el catalogo y en el panel, pero se pierde al recargar la pagina
        productos.unshift({
            id: Math.max(...productos.map((p) => p.id)) + 1,
            nombre: String(datos.get('nombre')).trim(),
            productor: productorDePrueba,
            precio: Number(datos.get('precio')),
            unidad: datos.get('unidad') as Unidad,
            disponible: Number(datos.get('disponible')),
            categoria: datos.get('categoria') as Categoria,
            descripcion: String(datos.get('descripcion')).trim(),
        })

        navegar('/vendedor')
    }

    return (
        <div className = "panel-usuario">
            <MenuLateral rol = "Vendedor" enlaces = {enlacesVendedor}/>

            <main className = "panel-usuario-contenido">
                <TituloSeccion
                    etiqueta = "Gestión de inventario"
                    titulo = "Publicar producto"
                    descripcion = "Completa la información para publicar un producto en el catálogo."
                />

                <form className = "publicar" onSubmit = {guardarProducto}>
                    <div className = "campo publicar-nombre">
                        <label htmlFor = "nombre">Nombre del producto</label>
                        <input id = "nombre" name = "nombre" type = "text" placeholder = "Ej. Papa pastusa" required/>
                    </div>

                    <div className = "campo">
                        <label htmlFor = "categoria">Categoría</label>
                        <select id = "categoria" name = "categoria" defaultValue = "" required>
                            <option value = "" disabled>Selecciona una categoría</option>
                            {Object.entries(nombresCategoria).map(([valor, texto]) => (
                                <option key = {valor} value = {valor}>{texto}</option>
                            ))}
                        </select>
                    </div>

                    <div className = "campo">
                        <label htmlFor = "precio">Precio</label>
                        <input id = "precio" name = "precio" type = "number" min = "1" step = "1" placeholder = "Ej. 3500" required/>
                    </div>

                    <div className = "campo">
                        <label htmlFor = "disponible">Cantidad disponible</label>
                        <input id = "disponible" name = "disponible" type = "number" min = "1" step = "1" placeholder = "Ej. 50" required/>
                    </div>

                    <div className = "campo">
                        <label htmlFor = "unidad">Unidad de venta</label>
                        <select id = "unidad" name = "unidad" defaultValue = "" required>
                            <option value = "" disabled>Kilogramo, unidad, litro...</option>
                            {Object.entries(nombresUnidad).map(([valor, nombres]) => (
                                <option key = {valor} value = {valor}>{nombres.larga}</option>
                            ))}
                        </select>
                    </div>

                    <div className = "campo publicar-completo">
                        <label htmlFor = "descripcion">Descripción</label>
                        <textarea id = "descripcion" name = "descripcion" rows = {2} placeholder = "Describe el producto, origen y características..." required/>
                    </div>

                    {/* Recuadro para la imagen: se puede hacer clic o arrastrar un archivo encima */}
                    <label
                        className = {arrastrando ? 'publicar-imagen publicar-imagen-activa' : 'publicar-imagen'}
                        onDragOver = {(evento) => { evento.preventDefault(); setArrastrando(true) }}
                        onDragLeave = {() => setArrastrando(false)}
                        onDrop = {soltarImagen}
                    >
                        <input
                            type = "file"
                            name = "imagen"
                            accept = "image/*"
                            onChange = {(evento) => setImagen(evento.target.files?.[0] ?? null)}
                        />
                        {imagen
                            ? <>Imagen seleccionada: <strong>{imagen.name}</strong></>
                            : 'Arrastra una imagen aquí o selecciona un archivo'
                        }
                    </label>

                    <div className = "publicar-acciones">
                        <Botones type = "submit">Guardar producto</Botones>
                        <Link to = "/vendedor" className = "publicar-cancelar">Cancelar</Link>
                    </div>
                </form>
            </main>
        </div>
    )
}
