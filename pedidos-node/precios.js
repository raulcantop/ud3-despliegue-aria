// Lógica de negocio: no sabe nada de HTTP ni de Express

const CARTA = { cafe: 1.5, tostada: 2.2, zumo: 2.5, bocadillo: 4.5 };

function calcularTotal(producto, cantidad) {
  if (!Object.hasOwn(CARTA, producto)) {
    throw new Error("Producto desconocido");
  }
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    throw new Error("Cantidad no válida");
  }
  return Number((CARTA[producto] * cantidad).toFixed(2));
}

module.exports = { CARTA, calcularTotal };