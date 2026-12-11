import type { Pedido } from '../types/pedido.ts'

export const pedidos: Pedido[] = [
    { id: 13, comprador: 'María López',  productoId: 6,  cantidad: 5, fecha: '2026-11-04', estado: 'pendiente' },
    { id: 14, comprador: 'Carlos Ruiz',  productoId: 21, cantidad: 2, fecha: '2026-11-03', estado: 'pendiente' },
    { id: 1,  comprador: 'Andres Gomez', productoId: 4,  cantidad: 5, fecha: '2026-11-02', estado: 'pendiente' },
    { id: 2,  comprador: 'Andres Gomez', productoId: 2,  cantidad: 2, fecha: '2026-11-01', estado: 'aceptado' },
    { id: 15, comprador: 'Ana Gómez',    productoId: 1,  cantidad: 3, fecha: '2026-10-31', estado: 'aceptado' },
    { id: 3,  comprador: 'Andres Gomez', productoId: 1,  cantidad: 3, fecha: '2026-10-30', estado: 'rechazado' },
    { id: 4,  comprador: 'Andres Gomez', productoId: 3,  cantidad: 2, fecha: '2026-10-28', estado: 'aceptado' },
    { id: 5,  comprador: 'Andres Gomez', productoId: 13, cantidad: 1, fecha: '2026-10-27', estado: 'pendiente' },
    { id: 16, comprador: 'Pedro Díaz',   productoId: 14, cantidad: 4, fecha: '2026-10-26', estado: 'pendiente' },
    { id: 6,  comprador: 'Andres Gomez', productoId: 21, cantidad: 1, fecha: '2026-10-25', estado: 'aceptado' },
    { id: 17, comprador: 'Laura Mejía',  productoId: 6,  cantidad: 2, fecha: '2026-10-24', estado: 'rechazado' },
    { id: 7,  comprador: 'Andres Gomez', productoId: 22, cantidad: 4, fecha: '2026-10-22', estado: 'aceptado' },
    { id: 8,  comprador: 'Andres Gomez', productoId: 15, cantidad: 2, fecha: '2026-10-20', estado: 'pendiente' },
    { id: 9,  comprador: 'Andres Gomez', productoId: 24, cantidad: 3, fecha: '2026-10-18', estado: 'aceptado' },
    { id: 10, comprador: 'Andres Gomez', productoId: 5,  cantidad: 4, fecha: '2026-10-15', estado: 'aceptado' },
    { id: 11, comprador: 'Andres Gomez', productoId: 25, cantidad: 1, fecha: '2026-10-12', estado: 'aceptado' },
    { id: 12, comprador: 'Andres Gomez', productoId: 14, cantidad: 2, fecha: '2026-10-10', estado: 'aceptado' },
]
