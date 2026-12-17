import { lerXpTotal, registrarGanho } from "@/gamificacao/armazenamento";
import { calcularNivel, type InfoNivel } from "@/gamificacao/nivel";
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

  const ganho = calcularGanhoTreino({
    exercicios,
    xpTotalAtual: xpAntes,
    datasAnteriores: conclusoes.map((c) => c.data),
    hoje: chaveHoje(),
  });

  await registrarConclusao(nome, musculosDosExercicios(exercicioIds));
  const xpDepois = ganho.total > 0 ? await registrarGanho(ganho) : xpAntes;

  const antes = calcularNivel(xpAntes);
  const depois = calcularNivel(xpDepois);

  return { ganho, antes, depois, subiuDeNivel: depois.nivel > antes.nivel };
}