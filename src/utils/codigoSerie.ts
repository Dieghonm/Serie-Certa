import type { ExercicioDoTreino, Treino } from "@/types/treino";

const PREFIXO = "SC1";
const ALFABETO =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

const MAX_TEXTO = 8000;
const MAX_EXERCICIOS = 200;
const MAX_NOME = 60;

// ---------- texto <-> bytes (UTF-8) ----------

function paraBytes(texto: string): number[] {
  const bytes: number[] = [];
  for (const caractere of texto) {
    const c = caractere.codePointAt(0) ?? 0;
    if (c < 0x80) {
      bytes.push(c);
    } else if (c < 0x800) {
      bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
    } else if (c < 0x10000) {
      bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    } else {
      bytes.push(
        0xf0 | (c >> 18),
        0x80 | ((c >> 12) & 0x3f),
        0x80 | ((c >> 6) & 0x3f),
        0x80 | (c & 0x3f),
      );
    }
  }
  return bytes;
}

function paraTexto(bytes: number[]): string | null {
  let texto = "";
  let i = 0;
  while (i < bytes.length) {
    const b = bytes[i];
    let extras = 0;
    let c = 0;
    if (b < 0x80) {
      c = b;
    } else if (b >= 0xc2 && b < 0xe0) {
      extras = 1;
      c = b & 0x1f;
    } else if (b >= 0xe0 && b < 0xf0) {
      extras = 2;
      c = b & 0x0f;
    } else if (b >= 0xf0 && b < 0xf5) {
      extras = 3;
      c = b & 0x07;
    } else {
      return null;
    }
    for (let k = 1; k <= extras; k++) {
      const seguinte = bytes[i + k];
      if (seguinte === undefined || (seguinte & 0xc0) !== 0x80) return null;
      c = (c << 6) | (seguinte & 0x3f);
    }
    if (c > 0x10ffff) return null;
    texto += String.fromCodePoint(c);
    i += extras + 1;
  }
  return texto;
}

// ---------- bytes <-> base64url ----------

function paraBase64Url(bytes: number[]): string {
  let saida = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i];
    const b = bytes[i + 1];
    const c = bytes[i + 2];
    const bloco = (a << 16) | ((b ?? 0) << 8) | (c ?? 0);
    saida += ALFABETO[(bloco >> 18) & 63];
    saida += ALFABETO[(bloco >> 12) & 63];
    if (b !== undefined) saida += ALFABETO[(bloco >> 6) & 63];
    if (c !== undefined) saida += ALFABETO[bloco & 63];
  }
  return saida;
}

function deBase64Url(texto: string): number[] | null {
  if (texto.length % 4 === 1) return null;
  const bytes: number[] = [];
  let acumulado = 0;
  let bits = 0;
  for (const caractere of texto) {
    const valor = ALFABETO.indexOf(caractere);
    if (valor < 0) return null;
    acumulado = (acumulado << 6) | valor;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((acumulado >> bits) & 0xff);
      acumulado &= (1 << bits) - 1;
    }
  }
  return bytes;
}

// ---------- verificador (FNV-1a de 32 bits) ----------

function verificador(bytes: number[]): string {
  let h = 0x811c9dc5;
  for (const b of bytes) {
    h ^= b;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

// ---------- gerar ----------

function numero(n: number): string {
  return String(Math.round(n * 100) / 100);
}

function limparNome(nome: string): string {
  return nome
    .replace(/[|\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NOME);
}

// Devolve null se nenhum exercício da série tem número.
export function gerarCodigo(
  treino: Treino,
  codigoDe: (exercicioId: string) => number | undefined,
): string | null {
  const itens: string[] = [];
  const vistos = new Set<number>();

  for (const item of treino.exercicios) {
    const codigo = codigoDe(item.exercicioId);
    if (codigo === undefined || vistos.has(codigo)) continue;
    vistos.add(codigo);
    let texto = `${codigo},${item.series},${item.repeticoes}`;
    if (item.carga > 0) texto += `,${numero(item.carga)}`;
    itens.push(texto);
  }

  if (itens.length === 0) return null;

  const dados = paraBytes(`${limparNome(treino.nome)}|${itens.join(";")}`);
  return `${PREFIXO}.${paraBase64Url(dados)}.${verificador(dados)}`;
}

// ---------- ler ----------

export type ResultadoLeitura =
  | { ok: true; nome: string; exercicios: ExercicioDoTreino[]; ignorados: number }
  | { ok: false; erro: string };

function falha(erro: string): ResultadoLeitura {
  return { ok: false, erro };
}

function inteiroEntre(texto: string, min: number, max: number): number | null {
  if (!/^\d{1,6}$/.test(texto)) return null;
  const n = Number(texto);
  return n >= min && n <= max ? n : null;
}

export function lerCodigo(
  entrada: string,
  idDe: (codigo: number) => string | undefined,
): ResultadoLeitura {
  const texto = entrada.replace(/\s+/g, "");
  if (texto === "") return falha("Cole o código da série no campo.");
  if (texto.length > MAX_TEXTO) return falha("O código é grande demais.");

  const partes = texto.split(".");
  if (partes.length !== 3 || !/^SC\d+$/.test(partes[0])) {
    return falha("Esse texto não parece ser um código de série.");
  }
  if (partes[0] !== PREFIXO) {
    return falha("Esse código é de uma versão mais nova do app. Atualize o app para importar.");
  }

  const bytes = deBase64Url(partes[1]);
  if (bytes === null || verificador(bytes) !== partes[2]) {
    return falha("O código está incompleto ou foi alterado. Copie de novo, por inteiro.");
  }

  const conteudo = paraTexto(bytes);
  if (conteudo === null) return falha("Não foi possível ler o código.");

  const separador = conteudo.indexOf("|");
  if (separador < 0) return falha("Não foi possível ler o código.");

  const nome = limparNome(conteudo.slice(0, separador)) || "Série importada";
  const itens = conteudo.slice(separador + 1).split(";").filter((i) => i !== "");
  if (itens.length === 0 || itens.length > MAX_EXERCICIOS) {
    return falha("O código não tem exercícios válidos.");
  }

  const exercicios: ExercicioDoTreino[] = [];
  const usados = new Set<string>();
  let ignorados = 0;

  for (const item of itens) {
    const campos = item.split(",");
    if (campos.length < 3 || campos.length > 4) {
      return falha("O código tem um exercício que não consegui ler.");
    }

    const codigo = inteiroEntre(campos[0], 1, 999999);
    const series = inteiroEntre(campos[1], 1, 99);
    const repeticoes = inteiroEntre(campos[2], 1, 999);
    let carga = 0;
    if (campos.length === 4) {
      if (!/^\d{1,4}(\.\d{1,2})?$/.test(campos[3])) {
        return falha("O código tem um exercício que não consegui ler.");
      }
      carga = Number(campos[3]);
    }
    if (codigo === null || series === null || repeticoes === null) {
      return falha("O código tem um exercício que não consegui ler.");
    }

    const exercicioId = idDe(codigo);
    if (exercicioId === undefined) {
      ignorados += 1;
      continue;
    }
    if (usados.has(exercicioId)) continue;
    usados.add(exercicioId);
    exercicios.push({ exercicioId, series, repeticoes, carga });
  }

  if (exercicios.length === 0) {
    return falha("Nenhum exercício desse código existe nesta versão do app.");
  }

  return { ok: true, nome, exercicios, ignorados };
}