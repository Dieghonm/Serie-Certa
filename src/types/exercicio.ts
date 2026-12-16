export type TipoExercicio = "academia" | "casa" | "cardio";

export type Exercicio = {
  id: string;
  codigo?: number;
  nome: string;
  descricao: string;
  img: string;
  grupoPrincipal: string;
  gruposSecundarios: string[];
  tipos?: TipoExercicio[];
  emSegundos?: boolean;
  emMinutos?: boolean;
};