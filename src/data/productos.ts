export type Producto = {
    id: number
    nombre: string
    productor: string
    precio: string
}

export const productos: Producto[] = [
    { id: 1,  nombre: 'Tomate chonto',       productor: 'Productora Ana María',   precio: '$4.500 / kg' },
    { id: 2,  nombre: 'Queso campesino',     productor: 'Productor Luis Pérez',   precio: '$18.000 / kg' },
    { id: 3,  nombre: 'Fríjol cargamanto',   productor: 'Productora Rosa Díaz',   precio: '$8.000 / kg' },
    { id: 4,  nombre: 'Papa pastusa',        productor: 'Productor Jorge Rojas',  precio: '$2.800 / kg' },
    { id: 5,  nombre: 'Papa criolla',        productor: 'Productor Jorge Rojas',  precio: '$4.200 / kg' },
    { id: 6,  nombre: 'Cebolla cabezona',    productor: 'Productora Ana María',   precio: '$3.500 / kg' },
    { id: 7,  nombre: 'Cebolla larga',       productor: 'Productora Marta Gómez', precio: '$3.000 / kg' },
    { id: 8,  nombre: 'Zanahoria',           productor: 'Productor Carlos Ruiz',  precio: '$2.500 / kg' },
    { id: 9,  nombre: 'Arveja verde',        productor: 'Productora Rosa Díaz',   precio: '$7.000 / kg' },
    { id: 10, nombre: 'Mazorca',             productor: 'Productor Luis Pérez',   precio: '$1.500 / und' },
    { id: 11, nombre: 'Plátano hartón',      productor: 'Productor Andrés Mora',  precio: '$3.200 / kg' },
    { id: 12, nombre: 'Yuca',                productor: 'Productor Andrés Mora',  precio: '$2.600 / kg' },
    { id: 13, nombre: 'Aguacate Hass',       productor: 'Productora Marta Gómez', precio: '$9.000 / kg' },
    { id: 14, nombre: 'Lulo',                productor: 'Productora Ana María',   precio: '$6.500 / kg' },
    { id: 15, nombre: 'Mora de Castilla',    productor: 'Productor Carlos Ruiz',  precio: '$7.500 / kg' },
    { id: 16, nombre: 'Fresa',               productor: 'Productora Rosa Díaz',   precio: '$10.000 / kg' },
    { id: 17, nombre: 'Uchuva',              productor: 'Productor Jorge Rojas',  precio: '$12.000 / kg' },
    { id: 18, nombre: 'Guayaba',             productor: 'Productor Andrés Mora',  precio: '$4.000 / kg' },
    { id: 19, nombre: 'Maracuyá',            productor: 'Productora Marta Gómez', precio: '$5.500 / kg' },
    { id: 20, nombre: 'Naranja valencia',    productor: 'Productor Luis Pérez',   precio: '$2.900 / kg' },
    { id: 21, nombre: 'Huevos campesinos',   productor: 'Productora Ana María',   precio: '$16.000 / 30 und' },
    { id: 22, nombre: 'Leche fresca',        productor: 'Productor Luis Pérez',   precio: '$3.000 / L' },
    { id: 23, nombre: 'Cuajada',             productor: 'Productora Marta Gómez', precio: '$12.000 / kg' },
    { id: 24, nombre: 'Panela',              productor: 'Productor Carlos Ruiz',  precio: '$5.000 / kg' },
    { id: 25, nombre: 'Café de origen',      productor: 'Productora Rosa Díaz',   precio: '$28.000 / 500 g' },
]
