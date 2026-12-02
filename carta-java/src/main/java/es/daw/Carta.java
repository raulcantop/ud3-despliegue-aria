package es.daw;

import java.util.LinkedHashMap;
import java.util.Map;

/** Modelo: los productos y las reglas de negocio de la cafetería. */
public class Carta {

 private final Map<String, Double> productos = new LinkedHashMap<>();

 public Carta() {
 productos.put("Café", 1.50);
 productos.put("Tostada", 2.20);
 productos.put("Zumo", 2.50);
 productos.put("Bocadillo", 45.00);
 }

 public Map<String, Double> getProductos() {
 return productos;
 }

 public double total(String producto, int cantidad) {
 if (!productos.containsKey(producto) || cantidad < 1) {
 throw new IllegalArgumentException("Pedido no válido");
 }
 return productos.get(producto) * cantidad;
 }
}