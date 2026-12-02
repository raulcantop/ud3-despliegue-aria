package es.daw;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class CartaTest {

 private final Carta carta = new Carta();

 @Test
 void laCartaTieneCafe() {
 assertTrue(carta.getProductos().containsKey("Café"));
 }

 @Test
 void elTotalMultiplicaPrecioPorCantidad() {
 assertEquals(4.50, carta.total("Café", 3), 0.001);
 }

 @Test
 void unaCantidadCeroNoEsValida() {
 assertThrows(IllegalArgumentException.class,
 () -> carta.total("Café", 0));
 }
 
@Test
 void ningunPrecioPasaDeDiezEuros() {
 assertTrue(carta.getProductos().values().stream()
 .allMatch(precio -> precio > 0 && precio < 10));
 }
}