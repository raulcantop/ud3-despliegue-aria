const test = require("node:test");
const assert = require("node:assert");
const app = require("./app");
const { calcularTotal } = require("./precios");

test("tres cafés cuestan 4.5", () => {
  assert.strictEqual(calcularTotal("cafe", 3), 4.5);
});

test("una cantidad cero no es válida", () => {
  assert.throws(() => calcularTotal("cafe", 0), /Cantidad no válida/);
});

test("GET /productos responde 200 con la carta", async () => {
  const servidor = app.listen(0); // 0 = cualquier puerto libre
  try {
    const { port } = servidor.address();
    const res = await fetch("http://localhost:" + port + "/productos");
    assert.strictEqual(res.status, 200);
    assert.strictEqual((await res.json()).zumo, 2.5);
  } finally {
    servidor.close();
  }
});