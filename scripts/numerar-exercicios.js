// Uso, na raiz do projeto:  node scripts/numerar-exercicios.js
// Dá a cada exercício um número fixo ("codigo"), usado no código de compartilhamento.
// Quem já tem número mantém. Quem não tem recebe o próximo número livre.
// IMPORTANTE: nunca mude nem reaproveite o "codigo" de um exercício depois que ele existir,
// porque códigos de séries já compartilhados dependem desse número.

const fs = require("fs");
const path = require("path");

const arquivo = path.join(__dirname, "..", "src", "data", "exercicios.json");
const lista = JSON.parse(fs.readFileSync(arquivo, "utf8"));

const usados = new Set();
const repetidos = [];
for (const e of lista) {
  if (Number.isInteger(e.codigo) && e.codigo > 0 && !usados.has(e.codigo)) {
    usados.add(e.codigo);
  } else {
    if (e.codigo !== undefined) repetidos.push(e.id);
    delete e.codigo;
  }
}

let proximo = Math.max(0, ...usados);
let novos = 0;
const resultado = lista.map((e) => {
  const codigo = e.codigo ?? ++proximo;
  if (e.codigo === undefined) novos += 1;
  const { id, codigo: _ignorado, ...resto } = e;
  return { id, codigo, ...resto };
});

fs.writeFileSync(arquivo, JSON.stringify(resultado, null, 2) + "\n", "utf8");

console.log(`Exercícios: ${resultado.length}`);
console.log(`Números novos atribuídos: ${novos}`);
console.log(`Maior número em uso: ${proximo}`);
if (repetidos.length > 0) {
  console.log(`Aviso: estes tinham número inválido ou repetido e receberam outro: ${repetidos.join(", ")}`);
}