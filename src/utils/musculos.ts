import type { Slug } from "react-native-body-highlighter";
import { Conclusao } from "@/types/treino";
import { buscarPorId } from "@/utils/exercicios";

const HORA = 60 * 60 * 1000;

export type EstadoMusculo = "vermelho" | "amarelo" | "verde";

const POR_GRUPO: Record<string, Slug[]> = {
  peito: ["chest"],
  costas: ["upper-back", "trapezius"],
  ombros: ["deltoids"],
  biceps: ["biceps"],
  triceps: ["triceps"],
  antebraco: ["forearm"],
  pernas: ["quadriceps", "hamstring", "adductors"],
  gluteos: ["gluteal"],
  panturrilha: ["calves"],
  core: ["abs", "obliques"],
  obliquos: ["obliques"],
};

// Exercícios em que o grupo é amplo demais: aqui vale só o músculo certo.
const POR_EXERCICIO: Record<string, Slug[]> = {
  "cadeira-extensora": ["quadriceps"],
  "extensora-unilateral": ["quadriceps"],
  "cadeira-flexora": ["hamstring"],
  "mesa-flexora": ["hamstring"],
  "flexora-em-pe": ["hamstring"],
  "nordic-curl": ["hamstring"],
  "cadeira-adutora": ["adductors"],
  "cadeira-abdutora": ["gluteal"],
  stiff: ["hamstring", "lower-back"],
  "stiff-unilateral": ["hamstring", "lower-back"],
  "good-morning": ["hamstring", "lower-back"],
  "levantamento-terra": ["quadriceps", "hamstring", "lower-back"],
  "levantamento-terra-sumo": ["quadriceps", "hamstring", "adductors", "lower-back"],
  "hiperextensao-lombar": ["lower-back"],
  superman: ["lower-back"],
  "superman-alternado": ["lower-back"],
  "tibial-anterior": ["tibialis"],
};

export const TODOS_MUSCULOS: Slug[] = [
  ...new Set<Slug>([...Object.values(POR_GRUPO).flat(), "lower-back", "tibialis"]),
];

/** Músculos primários e secundários dos exercícios informados. */
export function musculosDosExercicios(ids: string[]): Slug[] {
  const musculos = ids.flatMap((id) => {
    const exercicio = buscarPorId(id);
    if (exercicio === undefined) return [];

    const primarios = POR_EXERCICIO[id] ?? POR_GRUPO[exercicio.grupoPrincipal] ?? [];
    const secundarios = exercicio.gruposSecundarios.flatMap((g) => POR_GRUPO[g] ?? []);
    return [...primarios, ...secundarios];
  });
  return [...new Set(musculos)];
}

/** Menos de 24 h: vermelho. De 24 a 48 h: amarelo. Depois: verde. */
export function estadoDoMusculo(
  musculo: Slug,
  conclusoes: Conclusao[],
  agora = Date.now(),
): EstadoMusculo {
  const ultimo = conclusoes.reduce(
    (maior, c) =>
      c.musculos?.includes(musculo) ? Math.max(maior, c.momento ?? 0) : maior,
    0,
  );
  const horas = (agora - ultimo) / HORA;

  if (horas < 24) return "vermelho";
  if (horas < 48) return "amarelo";
  return "verde";
}