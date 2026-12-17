import {
  DIAS_META_SEMANA,
  DIFICULDADE_PADRAO,
  FAIXAS_PISO,
  MAX_SEMANAS_SEGUIDAS,
  MULTIPLICADOR_CARDIO,
  XP_DIA_EXTRA,
  XP_META_SEMANA,
  XP_POR_DIFICULDADE,
  XP_POR_SEMANA_SEGUIDA,
  XP_TREINO_CONCLUIDO,
} from "@/gamificacao/balanceamento";
import { calcularNivel, type InfoNivel } from "@/gamificacao/nivel";
import { inicioDaSemana, semanaAnterior } from "@/gamificacao/semana";
import type { Dificuldade } from "@/types/exercicio";

export type ExercicioParaXp = {
  dificuldade?: Dificuldade;
  cardio: boolean;
};

export type GanhoXp = {
  data: string;
  exercicios: number;
  conclusao: number;
  impulso: number;
  metaSemana: number;
  diasExtras: number;
  constancia: number;
  total: number;
  jaTreinouHoje: boolean;
};

type Entrada = {
  exercicios: ExercicioParaXp[];
  xpTotalAtual: number;
  datasAnteriores: string[];
  hoje: string;
};

export function xpDoExercicio({ dificuldade, cardio }: ExercicioParaXp): number {
  const base = XP_POR_DIFICULDADE[dificuldade ?? DIFICULDADE_PADRAO];
  return Math.round(cardio ? base * MULTIPLICADOR_CARDIO : base);
}

function pisoDoTreino(info: InfoNivel): number {
  if (info.maximo) return 0;
  const faixa = FAIXAS_PISO.find((f) => info.nivel <= f.ate);
  if (faixa === undefined) return 0;
  if (faixa.divisor === 1) return info.xpNecessario - info.xpNoNivel;
  return Math.ceil(info.xpNecessario / faixa.divisor);
}

function diasPorSemana(datas: string[]): Map<string, number> {
  const porSemana = new Map<string, number>();
  for (const dia of new Set(datas)) {
    const semana = inicioDaSemana(dia);
    porSemana.set(semana, (porSemana.get(semana) ?? 0) + 1);
  }
  return porSemana;
}

export function calcularGanhoTreino({
  exercicios,
  xpTotalAtual,
  datasAnteriores,
  hoje,
}: Entrada): GanhoXp {
  if (datasAnteriores.includes(hoje)) {
    return {
      data: hoje,
      exercicios: 0,
      conclusao: 0,
      impulso: 0,
      metaSemana: 0,
      diasExtras: 0,
      constancia: 0,
      total: 0,
      jaTreinouHoje: true,
    };
  }

  const xpExercicios = exercicios.reduce((soma, e) => soma + xpDoExercicio(e), 0);
  const base = xpExercicios + XP_TREINO_CONCLUIDO;
  const impulso = Math.max(0, pisoDoTreino(calcularNivel(xpTotalAtual)) - base);

  const porSemana = diasPorSemana(datasAnteriores);
  const semanaAtual = inicioDaSemana(hoje);
  const diasNaSemana = (porSemana.get(semanaAtual) ?? 0) + 1;

  let metaSemana = 0;
  let diasExtras = 0;
  let constancia = 0;

  if (diasNaSemana === DIAS_META_SEMANA) {
    metaSemana = XP_META_SEMANA;

    let seguidas = 0;
    let semana = semanaAnterior(semanaAtual);
    while (
      seguidas < MAX_SEMANAS_SEGUIDAS &&
      (porSemana.get(semana) ?? 0) >= DIAS_META_SEMANA
    ) {
      seguidas += 1;
      semana = semanaAnterior(semana);
    }
    constancia = seguidas * XP_POR_SEMANA_SEGUIDA;
  } else if (diasNaSemana > DIAS_META_SEMANA) {
    diasExtras = XP_DIA_EXTRA;
  }

  return {
    data: hoje,
    exercicios: xpExercicios,
    conclusao: XP_TREINO_CONCLUIDO,
    impulso,
    metaSemana,
    diasExtras,
    constancia,
    total: base + impulso + metaSemana + diasExtras + constancia,
    jaTreinouHoje: false,
  };
}