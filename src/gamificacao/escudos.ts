import {
  DIAS_META_SEMANA,
  MAX_ESCUDOS,
  SEMANAS_POR_ESCUDO,
} from "@/gamificacao/balanceamento";
import {
  diasPorSemana,
  inicioDaSemana,
  semanaAnterior,
} from "@/gamificacao/semana";
import { RECOMPENSAS } from "@/gamificacao/recompensas";

export const NIVEIS_ESCUDO = RECOMPENSAS.filter((r) => r.tipo === "escudo").map((r) => r.nivel);


export function escudosDeNivel(nivel: number): number {
  return NIVEIS_ESCUDO.filter((n) => n <= nivel).length;
}

export type SituacaoSemanas = {
  semanasSeguidas: number;
  semanasSeguidasAteAnterior: number;
  maiorSequencia: number;
  escudos: number;
  protegidas: number;
};

export function analisarSemanas(
  datas: string[],
  hoje: string,
  escudosBonus = 0,
): SituacaoSemanas {
  const porSemana = diasPorSemana(datas);
  const atual = inicioDaSemana(hoje);
  const primeira = [...porSemana.keys()].sort()[0];

  const semanas: string[] = [];
  if (primeira !== undefined) {
    let semana = semanaAnterior(atual);
    while (semana >= primeira) {
      semanas.unshift(semana);
      semana = semanaAnterior(semana);
    }
  }

  let seguidas = 0;
  let escudos = escudosBonus;
  let protegidas = 0;
  let maior = 0;

  for (const semana of semanas) {
    if ((porSemana.get(semana) ?? 0) >= DIAS_META_SEMANA) {
      seguidas += 1;
      if (seguidas % SEMANAS_POR_ESCUDO === 0 && escudos < MAX_ESCUDOS) {
        escudos += 1;
      }
    } else if (seguidas > 0 && escudos > 0) {
      escudos -= 1;
      protegidas += 1;
    } else {
      seguidas = 0;
    }
    maior = Math.max(maior, seguidas);
  }

  const ateAnterior = seguidas;

  if ((porSemana.get(atual) ?? 0) >= DIAS_META_SEMANA) {
    seguidas += 1;
    if (seguidas % SEMANAS_POR_ESCUDO === 0 && escudos < MAX_ESCUDOS) {
      escudos += 1;
    }
  }
  maior = Math.max(maior, seguidas);

  return {
    semanasSeguidas: seguidas,
    semanasSeguidasAteAnterior: ateAnterior,
    maiorSequencia: maior,
    escudos,
    protegidas,
  };
}