<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="es">
<head>
 <meta charset="UTF-8">
 <title>Dinámico</title>
</head>
<body>
 <h1>Página dinámica</h1>
 <p>Hora del servidor: <%= java.time.LocalTime.now() %></p>
</body>
</html>