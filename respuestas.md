# Respuestas � UD3 Servidores de aplicaciones

Nombre y apellidos:Raul Canto Peno 
Grupo:2�DAW 

1. ¿Qué diferencia hay entre un servidor web y uno de aplicaciones? Pon un ejemplo de contenido estático y otro dinámico de tu práctica. De las tres capas, ¿cuál no tiene un servidor propio y qué consecuencia tiene al reiniciar?

Un servidor web se limita a entregar los ficheros exactamente como están guardados en disco, mientras que uno de aplicaciones ejecuta código para construir la respuesta en el momento. En mi práctica, /hola/index.html es contenido estático, y /hola/hora.jsp y /carta/productos son dinámicos, porque el servidor los procesa antes de contestar. La capa de datos es la que no tiene servidor propio: los pedidos y las visitas viven en la memoria RAM. Por eso, al reiniciar Tomcat o Node, los pedidos desaparecen y el contador de visitas empieza otra vez desde 1.

2. ¿Cuándo se ejecutaron init(), doGet() y destroy()? ¿Por qué el contador volvió a 1? ¿Qué relación hay entre una JSP y un servlet?

init() se ejecutó una sola vez, en la primera petición al servlet, ya que mi web.xml no define load-on-startup. doGet() se lanzó en cada acceso a /carta/productos, y destroy() se llamó una vez cuando Tomcat retiró la aplicación al redesplegarla. El contador volvió a 1 porque, al redesplegar, Tomcat descarta la instancia anterior del servlet y crea otra desde cero, con la variable en 0. En cuanto a la JSP, Tomcat la traduce internamente a un servlet Java y la compila la primera vez que alguien la solicita.

3. ¿Qué hace mvn package antes de generar el WAR? ¿Por qué no se incluye en él la API de Servlets? ¿Para qué sirve web.xml?

Antes de empaquetar, mvn package compila el código Java, copia los recursos (en app.properties sustituye ${project.version} por la versión real) y ejecuta las pruebas unitarias; si alguna falla, no se genera el WAR. La API de Servlets no viaja dentro del WAR porque su ámbito es provided: Tomcat ya la trae en su instalación. El archivo web.xml sirve para declarar el servlet, asociarlo a la URL que atiende (/productos), indicar la página de bienvenida y definir la página de error del 404.

4. ¿Cómo llegó el error de la 1.1.0 a producción? ¿Por qué la corrección es la 1.1.1 y no la 1.2.0? ¿Qué habría cambiado con blue-green o con canary?

Al añadir el bocadillo en la 1.1.0 escribí el precio como 45.00 en lugar de 4.50, y nada lo detectó: las pruebas no comprobaban los precios y todavía no existía un pipeline de CI que frenara el despliegue. La corrección es la 1.1.1 y no la 1.2.0 porque solo arregla un defecto, sin añadir funcionalidades nuevas, así que es un cambio PATCH. Con blue-green, la 1.1.0 se habría revisado en un entorno paralelo antes de pasarle el tráfico real, y con canary el error solo lo habría visto un pequeño grupo de clientes antes de poder frenarlo.

5. ¿Qué diferencia hay entre package.json y package-lock.json? ¿Qué cambió entre desarrollo y producción sin tocar el código? ¿Qué aportarían PM2 y Nginx?

package.json recoge la configuración del proyecto y rangos de versiones compatibles (como ^5.3.0 para Express), mientras que package-lock.json fija las versiones exactas para que npm ci instale siempre lo mismo. Entre desarrollo y producción solo cambiaron los archivos de entorno: producción usa NODE_ENV=production y el puerto 4000 (desarrollo, development y el 3000), y con production Express deja de mostrar al cliente la traza de los errores internos. En un servidor real, PM2 reiniciaría la API automáticamente si se cayera, y Nginx se ocuparía del HTTPS, de servir los archivos estáticos y de repartir la carga.

6. ¿Tu pipeline hace distribución o implementación continua? ¿Por qué? ¿Qué habría que añadir para pasar de una a otra?

Mi pipeline hace distribución continua: en cada push a main compila, pasa todas las pruebas de Java y Node y deja el carta.war subido como artefacto, validado y listo para desplegar. Sin embargo, no lo publica por sí solo, porque yo tengo que copiarlo a mano a webapps de Tomcat. Para pasar a implementación continua habría que añadir un paso final que despliegue automáticamente el WAR en el servidor cuando main supere todas las pruebas.