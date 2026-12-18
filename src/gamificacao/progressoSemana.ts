import { DIAS_META_SEMANA } from "@/gamificacao/balanceamento";
import { analisarSemanas } from "@/gamificacao/escudos";
import { diasPorSemana, inicioDaSemana } from "@/gamificacao/semana";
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
  escudosBonus = 0,
): ProgressoSemana {
  const porSemana = diasPorSemana(datas);
  const semanaAtual = inicioDaSemana(hoje);
  const diasNaSemana = porSemana.get(semanaAtual) ?? 0;
  const metaCumprida = diasNaSemana >= DIAS_META_SEMANA;
  const { semanasSeguidas } = analisarSemanas(datas, hoje, escudosBonus);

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