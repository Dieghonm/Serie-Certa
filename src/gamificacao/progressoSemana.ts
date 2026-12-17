import { DIAS_META_SEMANA } from "@/gamificacao/balanceamento";
import { diasPorSemana, inicioDaSemana, semanaAnterior } from "@/gamificacao/semana";
import type { GanhoXp } from "@/gamificacao/xp";

export type ProgressoSemana = {
  diasNaSemana: number;
  meta: number;
  metaCumprida: boolean;
  semanasSeguidas: number;
};

export function calcularProgressoSemana(
  datas: string[],
  hoje: string,
): ProgressoSemana {
  const porSemana = diasPorSemana(datas);
  const semanaAtual = inicioDaSemana(hoje);
  const diasNaSemana = porSemana.get(semanaAtual) ?? 0;
  const metaCumprida = diasNaSemana >= DIAS_META_SEMANA;

  let semanasSeguidas = 0;
  let semana = metaCumprida ? semanaAtual : semanaAnterior(semanaAtual);
  while ((porSemana.get(semana) ?? 0) >= DIAS_META_SEMANA) {
    semanasSeguidas += 1;
    semana = semanaAnterior(semana);
  }

  return {
    diasNaSemana,
    meta: DIAS_META_SEMANA,
    metaCumprida,
    semanasSeguidas,
  };
}

export function mensagemDaSemana(
  ganho: GanhoXp,
  progresso: ProgressoSemana,
): string | null {
  if (ganho.jaTreinouHoje) return null;

  if (ganho.metaSemana > 0) {
    return progresso.semanasSeguidas <= 1
      ? "Semana completa!"
      : `${progresso.semanasSeguidas}ª semana sem falhar!`;
  }

  if (ganho.diasExtras > 0) return "Dia extra na semana!";

  return `${progresso.diasNaSemana} de ${progresso.meta} esta semana`;
}