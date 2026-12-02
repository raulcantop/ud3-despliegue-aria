# Plan de despliegue · carta 1.1.0

1. Planificación
   - Qué cambia: se añade un producto nuevo, el bocadillo, a la carta (clase Carta.java). Es una función nueva y compatible con la anterior, por eso la versión pasa de 1.0.0 a 1.1.0 (MINOR). No cambia ninguna URL.
   - Día y hora, y por qué: martes a las 21:15, justo después del cierre (la cafetería cierra a las 21:00). A esa hora no hay clientes y estamos lejos de la hora punta (8:00 a 11:00). Evito el viernes porque, si algo falla, no habría margen para arreglarlo con calma.
   - Quién supervisa y puede arreglarlo: yo, como responsable del despliegue, conectado durante todo el proceso y unos minutos después. Tengo a mano el artefacto anterior (carta-1.0.0.war) para volver atrás si hace falta.

2. Desarrollo (en qué entorno se hace el cambio): en el entorno local, en mi proyecto ud3-despliegue-aria (carpeta carta-java). Se añade la línea del bocadillo en Carta.java, se sube la versión a 1.1.0 en pom.xml y se guarda en Git. Nunca se edita nada directamente en producción (el Tomcat de C:\tomcat).

3. Pruebas (qué se comprueba antes de producción):
   - Ejecutar mvn clean package: se lanzan las pruebas unitarias y solo se genera el WAR si aparece BUILD SUCCESS.
   - Comprobar que el WAR contiene web.xml, las clases y las vistas, y que no incluye ningún .jar.
   - Revisar a mano los precios de la carta, porque las pruebas actuales no los comprueban. Conviene añadir una prueba que valide que ningún precio es absurdo (por ejemplo, mayor de 10 €).
   - Guardar el artefacto como artefactos/carta-1.1.0.war y crear la etiqueta v1.1.0 en Git.

4. Despliegue
   - Estrategia elegida y qué efecto tiene en los usuarios: recreate. Se retira la versión antigua y se pone la nueva, con un corte de servicio de unos segundos mientras Tomcat ejecuta destroy() de la 1.0.0 e init() de la 1.1.0. Como se hace fuera del horario de apertura, no afecta a ningún cliente. Se pierde el contador de visitas, que está en memoria y no es un dato importante.
   - Pasos:
     1. Comprobar que existe artefactos/carta-1.0.0.war (el de rollback).
     2. Construir con mvn clean package y verificar BUILD SUCCESS.
     3. Guardar artefactos/carta-1.1.0.war, hacer el commit y crear la etiqueta v1.1.0.
     4. Copiar target/carta.war en C:/tomcat/webapps/carta.war (autodeploy).
     5. Esperar en la terminal A el destroy() de la versión antigua y el nuevo despliegue.

5. Supervisión (qué se revisa justo después):
   - En la terminal A: que aparece init() version 1.1.0 y que no hay errores ni excepciones.
   - En el navegador (http://localhost:8080/carta/): que la carta muestra Versión 1.1.0, que aparecen los cuatro productos y que todos los precios son correctos.
   - Que /carta/productos no devuelve errores 404 ni 500.
   - Vigilar unos minutos y volver a mirar a primera hora del día siguiente, antes de la hora punta.

Rollback
   - Qué situación lo activa: cualquier fallo que afecte a los clientes y que no se pueda corregir en pocos minutos: precios incorrectos, errores 404 en la carta, excepciones en la terminal A o una versión distinta de la esperada. Si volver a la versión anterior arregla el problema, se hace el rollback primero y se investiga después.
   - Qué artefacto se restaura y cómo: artefactos/carta-1.0.0.war, la última versión que funcionaba. Se copia sobre el WAR desplegado con cp ../artefactos/carta-1.0.0.war C:/tomcat/webapps/carta.war. Luego se espera a ver destroy() de la 1.1.0 e init() de la 1.0.0 en la terminal A, y se comprueba en el navegador que la carta vuelve a mostrar Versión 1.0.0 con tres productos. El fallo se corrige después en local y se publica como versión de corrección (PATCH).