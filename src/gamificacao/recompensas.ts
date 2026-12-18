import { BONECOS } from "@/gamificacao/bonecos";
import { CABECAS } from "@/gamificacao/cabecas";
import { NIVEIS_ESCUDO } from "@/gamificacao/escudos";
import { PACOTES_FRASES } from "@/gamificacao/frases";
import { TITULOS } from "@/gamificacao/titulos";

export type TipoRecompensa =
  | "paleta"
  | "fundo"
  | "boneco"
  | "cabeca"
  | "frase"
  | "titulo"
  | "escudo";

export type Recompensa = {
  tipo: TipoRecompensa;
  id: string;
  nome: string;
  nivel: number;
};

export type Marco = {
  nivel: number;
  recompensas: Recompensa[];
};

export const ICONES_RECOMPENSA: Record<TipoRecompensa, string> = {
  paleta: "🎨",
  fundo: "🖼️",
  boneco: "🧍",
  cabeca: "🎭",
  frase: "💬",
  titulo: "🏅",
  escudo: "🛡️",
};

const FIXAS: Recompensa[] = [
  { tipo: "paleta", id: "escuro", nome: "Paleta Laranja", nivel: 1 },
  { tipo: "fundo", id: "escuro", nome: "Fundo Academia", nivel: 1 },
  { tipo: "paleta", id: "roxo", nome: "Paleta Lilás", nivel: 3 },
  { tipo: "fundo", id: "roxo", nome: "Fundo Lilás", nivel: 7 },
  { tipo: "paleta", id: "azul", nome: "Paleta Oceano", nivel: 11 },
  { tipo: "fundo", id: "terracota", nome: "Fundo Terracota", nivel: 12 },
  { tipo: "fundo", id: "grafite", nome: "Fundo Grafite", nivel: 16 },
  { tipo: "fundo", id: "porquinho", nome: "Fundo Porquinho", nivel: 18 },
  { tipo: "paleta", id: "vinho", nome: "Paleta Vinho", nivel: 22 },
  { tipo: "fundo", id: "oceano", nome: "Fundo Oceano", nivel: 26 },
  { tipo: "fundo", id: "gato", nome: "Fundo Gato", nivel: 28 },
  { tipo: "paleta", id: "verde", nome: "Paleta Floresta", nivel: 36 },
  { tipo: "fundo", id: "floresta", nome: "Fundo Floresta", nivel: 38 },
  { tipo: "fundo", id: "entardecer", nome: "Fundo Entardecer", nivel: 42 },
  { tipo: "paleta", id: "petroleo", nome: "Paleta Petróleo", nivel: 46 },
  { tipo: "fundo", id: "cachorro", nome: "Fundo Cachorro", nivel: 48 },
  { tipo: "fundo", id: "framboesa", nome: "Fundo Framboesa", nivel: 57 },
  { tipo: "paleta", id: "rosa", nome: "Paleta Rosa", nivel: 59 },
  { tipo: "fundo", id: "aurora", nome: "Fundo Aurora", nivel: 61 },
  { tipo: "fundo", id: "metal", nome: "Fundo Metalizado", nivel: 69 },
  { tipo: "paleta", id: "ameixa", nome: "Paleta Ameixa", nivel: 72 },
  { tipo: "fundo", id: "ouro", nome: "Fundo Ouro", nivel: 74 },
  { tipo: "fundo", id: "lenda", nome: "Fundo Lenda", nivel: 81 },
  { tipo: "paleta", id: "terracota", nome: "Paleta Terracota", nivel: 85 },
  { tipo: "fundo", id: "esmeralda", nome: "Fundo Esmeralda", nivel: 87 },
  { tipo: "fundo", id: "safira", nome: "Fundo Safira", nivel: 92 },
  { tipo: "paleta", id: "dourado", nome: "Paleta Dourado", nivel: 95 },
  { tipo: "fundo", id: "rubi", nome: "Fundo Rubi", nivel: 99 },
  { tipo: "fundo", id: "cristal", nome: "Fundo Cristal", nivel: 100 },
];

export const RECOMPENSAS: Recompensa[] = [
  ...FIXAS,
  ...BONECOS.map(
    (b): Recompensa => ({
      tipo: "boneco",
      id: b.id,
      nome: `Boneco ${b.nome}`,
      nivel: b.nivel,
    }),
  ),
  ...CABECAS.map(
    (c): Recompensa => ({
      tipo: "cabeca",
      id: c.id,
      nome: `Cabeça ${c.nome}`,
      nivel: c.nivel,
    }),
  ),
  ...PACOTES_FRASES.map(
    (p): Recompensa => ({
      tipo: "frase",
      id: p.id,
      nome: `Frases ${p.nome}`,
      nivel: p.nivel,
    }),
  ),
  ...TITULOS.map(
    (t): Recompensa => ({
      tipo: "titulo",
      id: t.id,
      nome: `Título ${t.nome}`,
      nivel: t.nivel,
    }),
  ),
  ...NIVEIS_ESCUDO.map(
    (nivel): Recompensa => ({
      tipo: "escudo",
      id: `nivel-${nivel}`,
      nome: "Escudo de sequência",
      nivel,
    }),
  ),
].sort((a, b) => a.nivel - b.nivel);

export function nivelDaRecompensa(tipo: TipoRecompensa, id: string): number {
  const recompensa = RECOMPENSAS.find((r) => r.tipo === tipo && r.id === id);
  return recompensa === undefined ? Number.POSITIVE_INFINITY : recompensa.nivel;
}

export function estaDesbloqueada(
  tipo: TipoRecompensa,
  id: string,
  nivelAtual: number,
): boolean {
  return nivelDaRecompensa(tipo, id) <= nivelAtual;
}

export function proximoMarco(nivelAtual: number): Marco | null {
  const primeira = RECOMPENSAS.find((r) => r.nivel > nivelAtual);
  if (primeira === undefined) return null;
  return {
    nivel: primeira.nivel,
    recompensas: RECOMPENSAS.filter((r) => r.nivel === primeira.nivel),
  };
}

export function recompensasDesbloqueadas(
  nivelAnterior: number,
  nivelNovo: number,
): Recompensa[] {
  return RECOMPENSAS.filter(
    (r) => r.nivel > nivelAnterior && r.nivel <= nivelNovo,
  );
}