import { BONECOS } from "@/gamificacao/bonecos";
import { CONFETES } from "@/gamificacao/confetes";
import { PACOTES_FRASES } from "@/gamificacao/frases";
import { TITULOS } from "@/gamificacao/titulos";

export type TipoRecompensa =
  | "paleta"
  | "fundo"
  | "boneco"
  | "frase"
  | "confete"
  | "titulo";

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
  frase: "💬",
  confete: "🎊",
  titulo: "🏅",
};

const FIXAS: Recompensa[] = [
  { tipo: "paleta", id: "escuro", nome: "Paleta Laranja", nivel: 1 },
  { tipo: "paleta", id: "roxo", nome: "Paleta Lilás", nivel: 1 },
  { tipo: "fundo", id: "escuro", nome: "Fundo Academia", nivel: 1 },
  { tipo: "fundo", id: "roxo", nome: "Fundo Lilás", nivel: 1 },
  { tipo: "fundo", id: "terracota", nome: "Fundo Terracota", nivel: 2 },
  { tipo: "fundo", id: "grafite", nome: "Fundo Grafite", nivel: 3 },
  { tipo: "paleta", id: "azul", nome: "Paleta Oceano", nivel: 5 },
  { tipo: "fundo", id: "porquinho", nome: "Fundo Porquinho", nivel: 6 },
  { tipo: "fundo", id: "oceano", nome: "Fundo Oceano", nivel: 8 },
  { tipo: "paleta", id: "verde", nome: "Paleta Floresta", nivel: 10 },
  { tipo: "fundo", id: "gato", nome: "Fundo Gato", nivel: 11 },
  { tipo: "fundo", id: "floresta", nome: "Fundo Floresta", nivel: 13 },
  { tipo: "fundo", id: "entardecer", nome: "Fundo Entardecer", nivel: 15 },
  { tipo: "fundo", id: "cachorro", nome: "Fundo Cachorro", nivel: 17 },
  { tipo: "paleta", id: "rosa", nome: "Paleta Rosa", nivel: 20 },
  { tipo: "fundo", id: "framboesa", nome: "Fundo Framboesa", nivel: 20 },
  { tipo: "fundo", id: "aurora", nome: "Fundo Aurora", nivel: 25 },
  { tipo: "fundo", id: "metal", nome: "Fundo Metalizado", nivel: 28 },
  { tipo: "paleta", id: "dourado", nome: "Paleta Dourado", nivel: 30 },
  { tipo: "fundo", id: "ouro", nome: "Fundo Ouro", nivel: 40 },
  { tipo: "fundo", id: "lenda", nome: "Fundo Lenda", nivel: 50 },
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
  ...PACOTES_FRASES.map(
    (p): Recompensa => ({
      tipo: "frase",
      id: p.id,
      nome: `Frases ${p.nome}`,
      nivel: p.nivel,
    }),
  ),
  ...CONFETES.map(
    (c): Recompensa => ({
      tipo: "confete",
      id: c.id,
      nome: `Confete ${c.nome}`,
      nivel: c.nivel,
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