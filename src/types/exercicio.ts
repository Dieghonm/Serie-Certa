export type TipoExercicio = "academia" | "casa" | "cardio";

export type Dificuldade = "iniciante" | "intermediario" | "avancado";

export type Exercicio = {
  id: string;
  codigo?: number;
  nome: string;
  descricao: string;
  img: string;
  grupoPrincipal: string;
  gruposSecundarios: string[];
  tipos?: TipoExercicio[];
  dificuldade?: Dificuldade;
  emSegundos?: boolean;
  emMinutos?: boolean;
};