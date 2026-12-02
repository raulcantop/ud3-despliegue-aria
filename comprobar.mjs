import { existsSync, readFileSync } from "node:fs";

const TOMCAT = "http://localhost:8080";
const API = "http://localhost:4000";

let correctas = 0;
let total = 0;

async function comprobar(descripcion, prueba) {
  total++;
  let bien = false;
  try {
    bien = await prueba();
  } catch {
    // servidor parado o archivo que no existe: cuenta como fallo
  }
  if (bien) correctas++;
  console.log((bien ? "✔ " : "✖ ") + descripcion);
}

async function pedir(url, opciones) {
  const res = await fetch(url, opciones);
  return { estado: res.status, texto: await res.text() };
}

function enviar(cuerpo) {
  return pedir(API + "/pedidos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: cuerpo,
  });
}

const leer = (ruta) => readFileSync(ruta, "utf8");

// --- Tomcat ---
await comprobar("Tomcat sirve la página estática", async () =>
  (await pedir(TOMCAT + "/hola/index.html")).estado === 200);

await comprobar("la JSP se ejecuta en el servidor", async () => {
  const { texto } = await pedir(TOMCAT + "/hola/hora.jsp");
  return /Hora del servidor: \d\d:\d\d/.test(texto);
});

await comprobar("la portada de /carta/ responde", async () =>
  (await pedir(TOMCAT + "/carta/")).texto.includes("Ver la carta"));

await comprobar("está desplegada la versión 1.1.1", async () =>
  (await pedir(TOMCAT + "/carta/productos")).texto.includes("1.1.1"));

await comprobar("el bocadillo cuesta 4.50", async () =>
  /Bocadillo:\s*4\.50/.test((await pedir(TOMCAT + "/carta/productos")).texto));

await comprobar("WEB-INF es privada", async () =>
  (await pedir(TOMCAT + "/carta/WEB-INF/web.xml")).estado === 404);

await comprobar("la página de error 404 es la nuestra", async () => {
  const { estado, texto } = await pedir(TOMCAT + "/carta/no-existe");
  return estado === 404 && texto.includes("Aquí no hay café");
});

// --- API de Node ---
await comprobar("la API está en modo producción", async () =>
  (await pedir(API + "/salud")).texto.includes('"production"'));

await comprobar("un pedido correcto devuelve 201 y su total", async () => {
  const { estado, texto } = await enviar('{"producto":"cafe","cantidad":2}');
  return estado === 201 && JSON.parse(texto).total === 3;
});

await comprobar("un pedido con cantidad 0 devuelve 400", async () =>
  (await enviar('{"producto":"cafe","cantidad":0}')).estado === 400);

await comprobar("los errores no enseñan el código", async () => {
  const { estado, texto } = await enviar("{roto");
  return estado === 400 && !texto.includes("node_modules");
});

// --- Proyecto ---
await comprobar("se conservan los tres artefactos", () =>
  ["1.0.0", "1.1.0", "1.1.1"].every((v) =>
    existsSync("artefactos/carta-" + v + ".war")));

await comprobar("la API de Servlets tiene ámbito provided", () =>
  leer("carta-java/pom.xml").includes("<scope>provided</scope>"));

await comprobar("package-lock.json existe y Git ignora node_modules", () =>
  existsSync("pedidos-node/package-lock.json") &&
  leer(".gitignore").includes("node_modules"));

await comprobar("el job entrega depende de java y node", () =>
  leer(".github/workflows/ci.yml").includes("needs: [java, node]"));

console.log("Resultado: " + correctas + " de " + total);