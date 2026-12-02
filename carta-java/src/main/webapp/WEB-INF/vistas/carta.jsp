<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.Locale, java.util.Map" %>
<%
 @SuppressWarnings("unchecked")
 Map<String, Double> productos =
 (Map<String, Double>) request.getAttribute("productos");
%>
<!DOCTYPE html>
<html lang="es">
<head>
 <meta charset="UTF-8">
 <title>Carta · Cafetería Aria</title>
</head>
<body>
 <h1>Carta de la cafetería Aria</h1>
 <ul>
 <% for (Map.Entry<String, Double> p : productos.entrySet()) { %>
 <li><%= p.getKey() %>: <%= String.format(Locale.US, "%.2f",
 p.getValue()) %> €</li>
 <% } %>
 </ul>
 <p>Versión ${version} · Visita número ${visita}</p>
</body>
</html>