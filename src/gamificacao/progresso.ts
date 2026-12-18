import { lerXpTotal, registrarGanho } from "@/gamificacao/armazenamento";
import { conquistasNovas, type Conquista } from "@/gamificacao/conquistas";
import { escudosDeNivel } from "@/gamificacao/escudos";
import { calcularNivel, type InfoNivel } from "@/gamificacao/nivel";
import {
  calcularProgressoSemana,
  mensagemDaSemana,
  type ProgressoSemana,
} from "@/gamificacao/progressoSemana";
import {
  recompensasDesbloqueadas,
  type Recompensa,
} from "@/gamificacao/recompensas";
import {
  calcularGanhoTreino,
  type ExercicioParaXp,
  type GanhoXp,
} from "@/gamificacao/xp";
import { listarConclusoes, registrarConclusao } from "@/utils/armazenamento";
import { chaveHoje } from "@/utils/datas";
import { buscarPorId } from "@/utils/exercicios";
import { musculosDosExercicios } from "@/utils/musculos";

export type ResultadoConclusao = {
  ganho: GanhoXp;
  antes: InfoNivel;
  depois: InfoNivel;
  subiuDeNivel: boolean;
  premios: Recompensa[];
  conquistas: Conquista[];
  semana: ProgressoSemana;
  mensagemSemana: string | null;
};

export async function concluirTreinoComXp(
  nome: string,
  exercicioIds: string[],
): Promise<ResultadoConclusao> {
  const [conclusoes, xpAntes] = await Promise.all([
    listarConclusoes(),
    lerXpTotal(),
  ]);

  const exercicios: ExercicioParaXp[] = exercicioIds.flatMap((id) => {
    const exercicio = buscarPorId(id);
    if (exercicio === undefined) return [];
    return [
      {
        dificuldade: exercicio.dificuldade,
        cardio: exercicio.grupoPrincipal === "cardio",
      },
    ];
  });

  const hoje = chaveHoje();
  const datasAnteriores = conclusoes.map((c) => c.data);
  const antes = calcularNivel(xpAntes);

  const ganho = calcularGanhoTreino({
    exercicios,
    xpTotalAtual: xpAntes,
    datasAnteriores,
    hoje,
    escudosBonus: escudosDeNivel(antes.nivel),
  });

  await registrarConclusao(nome, musculosDosExercicios(exercicioIds));
  const xpDepois = ganho.total > 0 ? await registrarGanho(ganho) : xpAntes;
  const conclusoesDepois = await listarConclusoes();

  const depois = calcularNivel(xpDepois);

  const semana = calcularProgressoSemana(
    [...datasAnteriores, hoje],
    hoje,
    escudosDeNivel(depois.nivel),
  );
  const mensagemSemana = mensagemDaSemana(ganho, semana);

  return {
    ganho,
    antes,
    depois,
    subiuDeNivel: depois.nivel > antes.nivel,
    premios: recompensasDesbloqueadas(antes.nivel, depois.nivel),
    conquistas: conquistasNovas(
      { conclusoes, xpTotal: xpAntes },
      { conclusoes: conclusoesDepois, xpTotal: xpDepois },
    ),
    semana,
    mensagemSemana,
  };
}