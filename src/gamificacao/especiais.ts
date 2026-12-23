// Cabeça de datas especiais: só existe durante o período.
import { AJUSTE_CHAPEU, cabecaPorId, type ImagensCabeca, type OpcaoCabeca } from "@/gamificacao/recompensas";
import { gravar, ler } from "@/utils/chaveValor";
import { lerCabecaSalva, salvarCabeca, type Genero } from "@/utils/preferencias";

export const ID_ESPECIAL = "especial";
const CHAVE_VISTO = "serie-certa:especial-visto";
const CHAVE_ANTERIOR = "serie-certa:cabeca-anterior";

const GORRO: ImagensCabeca = { frente: require("../../assets/cabecas/gorro_natal_frente.png"), verso: require("../../assets/cabecas/gorro_natal_verso.png") };
const GORRO_FEM: ImagensCabeca = { frente: require("../../assets/cabecas/gorro_natal_fem_frente.png"), verso: require("../../assets/cabecas/gorro_natal_fem_verso.png") };
const REVEILLON: ImagensCabeca = { frente: require("../../assets/cabecas/reveillon_2027_frente.png"), verso: require("../../assets/cabecas/reveillon_2027_verso.png") };
const BOBO: ImagensCabeca = { frente: require("../../assets/cabecas/bobo_corte_frente.png"), verso: require("../../assets/cabecas/bobo_corte_verso.png") };
const CARNAVAL: ImagensCabeca = { frente: require("../../assets/cabecas/carnaval_frente.png"), verso: require("../../assets/cabecas/carnaval_verso.png") };
const COELHO: ImagensCabeca = { frente: require("../../assets/cabecas/orelhas_coelho_frente.png"), verso: require("../../assets/cabecas/orelhas_coelho_verso.png") };
const COELHO_FEM: ImagensCabeca = { frente: require("../../assets/cabecas/orelhas_coelho_fem_frente.png"), verso: require("../../assets/cabecas/orelhas_coelho_fem_verso.png") };
const EXPLORADOR: ImagensCabeca = { frente: require("../../assets/cabecas/explorador_frente.png"), verso: require("../../assets/cabecas/explorador_verso.png") };

type Periodo = {
  id: string;
  nome: Record<Genero, string>;
  imagens: Record<Genero, ImagensCabeca>;
  // md = mês * 100 + dia (25 de janeiro = 125)
  contem: (md: number, data: Date) => boolean;
};

function igual(nome: string, imagens: ImagensCabeca) {
  return { nome: { male: nome, female: nome }, imagens: { male: imagens, female: imagens } };
}

// Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher)
function pascoa(ano: number): Date {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(ano, Math.floor(n / 31) - 1, (n % 31) + 1);
}

function semanaDaPascoa(data: Date): boolean {
  const dia = new Date(data.getFullYear(), data.getMonth(), data.getDate());
  const faltam = Math.round((pascoa(data.getFullYear()).getTime() - dia.getTime()) / 86400000);
  return faltam >= 0 && faltam <= 7;
}

const PERIODOS: Periodo[] = [
  {
    id: "natal",
    nome: { male: "Gorro de Natal", female: "Gorro de Natal" },
    imagens: { male: GORRO, female: GORRO_FEM },
    contem: (md) => md >= 1220 && md <= 1227,
  },
  { id: "reveillon", ...igual("Réveillon 2027", REVEILLON), contem: (md) => md >= 1228 || md <= 103 },
  {
    id: "carnaval",
    nome: { male: "Bobo da Corte", female: "Carnaval" },
    imagens: { male: BOBO, female: CARNAVAL },
    contem: (md) => md >= 125 && md <= 215,
  },
  { id: "pascoa", ...igual("Orelhas de Coelho", COELHO), imagens: { male: COELHO, female: COELHO_FEM }, contem: (_, data) => semanaDaPascoa(data) },
  { id: "ferias", ...igual("Explorador", EXPLORADOR), contem: (md) => md >= 701 && md <= 731 },
];

function periodoDe(data: Date): Periodo | undefined {
  const md = (data.getMonth() + 1) * 100 + data.getDate();
  // O réveillon com "2027" só vale na virada de 2026 para 2027
  const ano = data.getMonth() === 0 ? data.getFullYear() - 1 : data.getFullYear();
  return PERIODOS.find((p) => p.contem(md, data) && (p.id !== "reveillon" || ano === 2026));
}

export function cabecaEspecial(genero: Genero, data = new Date()): OpcaoCabeca | undefined {
  const periodo = periodoDe(data);
  if (periodo === undefined) return undefined;
  return {
    id: ID_ESPECIAL,
    nome: periodo.nome[genero],
    nivel: 1,
    imagens: periodo.imagens[genero],
    ajuste: AJUSTE_CHAPEU,
  };
}

// Equipa a cabeça no primeiro dia em que o período aparece e desfaz quando acaba
export function atualizarCabecaEspecial(data = new Date()): void {
  const periodo = periodoDe(data);
  const salva = lerCabecaSalva() ?? "padrao";

  if (periodo === undefined) {
    if (salva === ID_ESPECIAL) salvarCabeca(ler(CHAVE_ANTERIOR) ?? "padrao");
    return;
  }

  const chave = `${periodo.id}-${data.getMonth() === 0 && periodo.id === "reveillon" ? data.getFullYear() - 1 : data.getFullYear()}`;
  if (ler(CHAVE_VISTO) === chave) return;
  if (salva !== ID_ESPECIAL) gravar(CHAVE_ANTERIOR, salva);
  gravar(CHAVE_VISTO, chave);
  salvarCabeca(ID_ESPECIAL);
}

export function cabecaEmUso(id: string | null, genero: Genero): OpcaoCabeca | undefined {
  if (id !== ID_ESPECIAL) return cabecaPorId(id);
  return cabecaEspecial(genero) ?? cabecaPorId(ler(CHAVE_ANTERIOR));
}
