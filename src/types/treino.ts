export type ExercicioDoTreino = {
  exercicioId: string;
  series: number;
  repeticoes: number;
  carga: number;
  comentario?: string;
};

export const DESCANSO_PADRAO = 60;

export type Treino = {
  id: string;
  nome: string;
  arquivado: boolean;
  criadoEm: string;
  exercicios: ExercicioDoTreino[];
  descanso?: number;
};

export type Conclusao = {
  id: string;
  data: string;
  nome: string;
};

// Mensagem que o usuário escreve em um dia do histórico.
export type Nota = {
  id: string;
  data: string;
  texto: string;
};