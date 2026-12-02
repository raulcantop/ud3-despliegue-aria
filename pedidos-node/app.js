const express = require("express");
const { CARTA, calcularTotal } = require("./precios");

const app = express();
const pedidos = [];

// Middleware 1: registra cada petición y la deja pasar con next()
app.use((req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
});

// Middleware 2: convierte el JSON recibido en el objeto req.body
app.use(express.json());

// Rutas
app.get("/salud", (req, res) => {
  res.json({ estado: "ok", entorno: process.env.NODE_ENV });
});

app.get("/productos", (req, res) => {
  res.json(CARTA);
});

app.post("/pedidos", (req, res) => {
  const { producto, cantidad } = req.body ?? {};
  try {
    const total = calcularTotal(producto, cantidad);
    const pedido = { id: pedidos.length + 1, producto, cantidad, total };
    pedidos.push(pedido);
    res.status(201).json(pedido);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Si ninguna ruta ha respondido, la petición llega hasta aquí
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

module.exports = app;