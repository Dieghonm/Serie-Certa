import { DIAS_META_SEMANA } from "@/gamificacao/balanceamento";
import { analisarSemanas, escudosDeNivel } from "@/gamificacao/escudos";
import { calcularNivel } from "@/gamificacao/nivel";
import { diasPorSemana, inicioDaSemana } from "@/gamificacao/semana";
import type { Conclusao } from "@/types/treino";
import { chaveHoje } from "@/utils/datas";

export type Estatisticas = {
  treinos: number;
  maiorSequenciaDias: number;
  semanasCompletas: number;
  maiorSequenciaSemanas: number;
  maxGruposNaSemana: number;
  nivel: number;
};

export type Conquista = {
  id: string;
  nome: string;
  descricao: string;
  icone: string;
  cumprida: (e: Estatisticas) => boolean;
};

export type DadosConquista = {
  conclusoes: Conclusao[];
  xpTotal: number;
};

const TOTAL_GRUPOS = 6;

const GRUPO_DO_MUSCULO: Record<string, string> = {
  chest: "peito",
  "upper-back": "costas",
  trapezius: "costas",
  "lower-back": "costas",
  deltoids: "ombros",
  biceps: "bracos",
  triceps: "bracos",
  forearm: "bracos",
  quadriceps: "pernas",
  hamstring: "pernas",
  adductors: "pernas",
  gluteal: "pernas",
  calves: "pernas",
  abs: "core",
  obliques: "core",
};

export const CONQUISTAS: Conquista[] = [
  {
    id: "treinos-1",
    nome: "Primeiro passo",
    descricao: "Conclua 1 treino",
    icone: "👟",
    cumprida: (e) => e.treinos >= 1,
  },
  {
    id: "treinos-10",
    nome: "Pegando o ritmo",
    descricao: "Conclua 10 treinos",
    icone: "💪",
    cumprida: (e) => e.treinos >= 10,
  },
  {
    id: "treinos-25",
    nome: "Rotina fixa",
    descricao: "Conclua 25 treinos",
    icone: "📆",
    cumprida: (e) => e.treinos >= 25,
  },
  {
    id: "treinos-50",
    nome: "Meio caminho",
    descricao: "Conclua 50 treinos",
    icone: "🥈",
    cumprida: (e) => e.treinos >= 50,
  },
  {
    id: "treinos-100",
    nome: "Centenário",
    descricao: "Conclua 100 treinos",
    icone: "🏆",
    cumprida: (e) => e.treinos >= 100,
  },
  {
    id: "semana-1",
    nome: "Semana completa",
    descricao: "Cumpra a meta de uma semana",
    icone: "✅",
    cumprida: (e) => e.semanasCompletas >= 1,
  },
  {
    id: "semanas-4",
    nome: "Mês de ferro",
    descricao: "4 semanas seguidas com a meta",
    icone: "🔥",
    cumprida: (e) => e.maiorSequenciaSemanas >= 4,
  },
  {
    id: "semanas-12",
    nome: "Trimestre invicto",
    descricao: "12 semanas seguidas com a meta",
    icone: "🛡️",
    cumprida: (e) => e.maiorSequenciaSemanas >= 12,
  },
  {
    id: "dias-7",
    nome: "Sete em sequência",
    descricao: "Treine 7 dias seguidos",
    icone: "⚡",
    cumprida: (e) => e.maiorSequenciaDias >= 7,
  },
  {
    id: "corpo-completo",
    nome: "Corpo completo",
    descricao: "Treine todos os grupos na mesma semana",
    icone: "🧬",
    cumprida: (e) => e.maxGruposNaSemana >= TOTAL_GRUPOS,
  },
  {
    id: "nivel-5",
    nome: "Nível 5",
    descricao: "Chegue ao nível 5",
    icone: "⭐",
    cumprida: (e) => e.nivel >= 5,
  },
  {
    id: "nivel-10",
    nome: "Nível 10",
    descricao: "Chegue ao nível 10",
    icone: "🌟",
    cumprida: (e) => e.nivel >= 10,
  },
  {
    id: "nivel-25",
    nome: "Nível 25",
    descricao: "Chegue ao nível 25",
    icone: "💫",
    cumprida: (e) => e.nivel >= 25,
  },
  {
    id: "nivel-50",
    nome: "Nível 50",
    descricao: "Chegue ao nível 50",
    icone: "👑",
    cumprida: (e) => e.nivel >= 50,
  },
  {
    id: "nivel-100",
    nome: "Nível máximo",
    descricao: "Chegue ao nível 100",
    icone: "💎",
    cumprida: (e) => e.nivel >= 100,
  },
];

function indiceDoDia(chave: string): number {
  const [ano, mes, dia] = chave.split("-").map(Number);
  return Math.round(Date.UTC(ano, mes - 1, dia) / 86400000);
}

function maiorSequencia(indices: number[], passo: number): number {
  let melhor = 0;
  let atual = 0;
  indices.forEach((valor, i) => {
    atual = i > 0 && valor - indices[i - 1] === passo ? atual + 1 : 1;
    melhor = Math.max(melhor, atual);
  });
  return melhor;
}

export function calcularEstatisticas(
  conclusoes: Conclusao[],
  xpTotal: number,
): Estatisticas {
  const dias = [...new Set(conclusoes.map((c) => c.data))].sort();
  const porSemana = diasPorSemana(dias);
  const nivel = calcularNivel(xpTotal).nivel;

  const semanasCompletas = [...porSemana.values()].filter(
    (quantidade) => quantidade >= DIAS_META_SEMANA,
  ).length;

  const gruposPorSemana = new Map<string, Set<string>>();
  for (const c of conclusoes) {
    const semana = inicioDaSemana(c.data);
    const grupos = gruposPorSemana.get(semana) ?? new Set<string>();
    for (const musculo of c.musculos ?? []) {
      const grupo = GRUPO_DO_MUSCULO[musculo];
      if (grupo !== undefined) grupos.add(grupo);
    }
    gruposPorSemana.set(semana, grupos);
  }

  const situacao = analisarSemanas(dias, chaveHoje(), escudosDeNivel(nivel));

  return {
    treinos: conclusoes.length,
    maiorSequenciaDias: maiorSequencia(dias.map(indiceDoDia), 1),
    semanasCompletas,
    maiorSequenciaSemanas: situacao.maiorSequencia,
    maxGruposNaSemana: Math.max(
      0,
      ...[...gruposPorSemana.values()].map((g) => g.size),
    ),
    nivel,
  };
}

export function conquistasCumpridas(
  conclusoes: Conclusao[],
  xpTotal: number,
): Conquista[] {
  const estatisticas = calcularEstatisticas(conclusoes, xpTotal);
  return CONQUISTAS.filter((c) => c.cumprida(estatisticas));
}

export function conquistasNovas(
  antes: DadosConquista,
  depois: DadosConquista,
): Conquista[] {
  const jaTinha = new Set(
    conquistasCumpridas(antes.conclusoes, antes.xpTotal).map((c) => c.id),
  );
  return conquistasCumpridas(depois.conclusoes, depois.xpTotal).filter(
    (c) => !jaTinha.has(c.id),
  );
}