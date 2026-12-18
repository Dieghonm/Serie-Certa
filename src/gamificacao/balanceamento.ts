import type { Dificuldade } from "@/types/exercicio";

export const NIVEL_MAXIMO = 100;

export const XP_POR_DIFICULDADE: Record<Dificuldade, number> = {
  iniciante: 10,
  intermediario: 15,
  avancado: 20,
};

export const DIFICULDADE_PADRAO: Dificuldade = "intermediario";
export const MULTIPLICADOR_CARDIO = 1.5;
export const XP_TREINO_CONCLUIDO = 50;

export const DIAS_META_SEMANA = 3;
export const XP_META_SEMANA = 100;
export const XP_DIA_EXTRA = 50;
export const XP_POR_SEMANA_SEGUIDA = 25;
export const MAX_SEMANAS_SEGUIDAS = 6;

export const SEMANAS_POR_ESCUDO = 2;
export const MAX_ESCUDOS = 3;

export const XP_NIVEIS_INICIAIS = [200, 500, 550, 600];
export const XP_NIVEL_SEGUINTE = 1400;
export const XP_AUMENTO_POR_NIVEL = 15;

export const FAIXAS_PISO = [
  { ate: 1, divisor: 1 },
  { ate: 4, divisor: 3 },
  { ate: 9, divisor: 6 },
];