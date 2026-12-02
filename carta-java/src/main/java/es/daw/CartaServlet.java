package es.daw;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;
import java.util.concurrent.atomic.AtomicInteger;

/** Controlador: recibe la petición, usa el modelo y elige la vista. */
public class CartaServlet extends HttpServlet {

 private final AtomicInteger visitas = new AtomicInteger();
 private Carta carta;
 private String version;

 @Override
 public void init() throws ServletException {
 carta = new Carta();
 version = leerVersion();
 System.out.println("[carta] init() version " + version);
 }

 @Override
 protected void doGet(HttpServletRequest req, HttpServletResponse resp)
 throws ServletException, IOException {
 int visita = visitas.incrementAndGet();
 System.out.println("[carta] doGet() visita " + visita
 + " en el hilo " + Thread.currentThread().getName());
 req.setAttribute("productos", carta.getProductos());
 req.setAttribute("version", version);
 req.setAttribute("visita", visita);
 req.getRequestDispatcher("/WEB-INF/vistas/carta.jsp")
 .forward(req, resp);
 }

 @Override
 public void destroy() {
 System.out.println("[carta] destroy() tras "
 + visitas.get() + " visitas");
 }

 private String leerVersion() throws ServletException {
 try (InputStream in = getClass()
 .getResourceAsStream("/app.properties")) {
 Properties datos = new Properties();
 datos.load(in);
 return datos.getProperty("version");
 } catch (IOException e) {
 throw new ServletException(e);
 }
 }
}