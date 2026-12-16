import exercicios from "../data/exercicios.json";
import { Exercicio, TipoExercicio } from "../types/exercicio";

const lista = exercicios as Exercicio[];

const porCodigo = new Map<number, Exercicio>();
for (const e of lista) {
  if (e.codigo !== undefined) porCodigo.set(e.codigo, e);
}

export const TIPOS: { id: TipoExercicio; rotulo: string }[] = [
  { id: "academia", rotulo: "Academia" },
  { id: "casa", rotulo: "Casa" },
  { id: "cardio", rotulo: "Cardio" },
];

const NOMES_GRUPOS: Record<string, string> = {
  costas: "Costas",
  biceps: "Bíceps",
  triceps: "Tríceps",
  peito: "Peito",
  ombros: "Ombros",
  pernas: "Pernas",
  gluteos: "Glúteos",
  panturrilha: "Panturrilha",
  antebraco: "Antebraço",
  core: "Core",
  cardio: "Cardio",
};

export function buscarTodos(): Exercicio[] {
  return lista;
}

export function buscarPorId(id: string): Exercicio | undefined {
  return lista.find((e) => e.id === id);
}

export function codigoDoExercicio(id: string): number | undefined {
  return buscarPorId(id)?.codigo;
}

export function idDoCodigo(codigo: number): string | undefined {
  return porCodigo.get(codigo)?.id;
}

export function tiposDoExercicio(e: Exercicio): TipoExercicio[] {
  return e.tipos ?? ["academia"];
}

export function buscarPorTipo(tipo: TipoExercicio): Exercicio[] {
  return lista.filter((e) => tiposDoExercicio(e).includes(tipo));
}

export function nomeDoGrupo(grupo: string): string {
  return NOMES_GRUPOS[grupo] ?? grupo;
}