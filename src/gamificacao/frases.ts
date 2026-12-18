export type PacoteFrases = {
  id: string;
  nome: string;
  nivel: number;
  frases: string[];
};

export const FRASES_BASE = [
  "Parabéns!!",
  "Mandou bem!",
  "Missão cumprida!",
  "Arrasou!",
  "Que treino!",
  "Orgulho de você!",
  "Foco total!",
  "É isso aí!",
];

export const PACOTES_FRASES: PacoteFrases[] = [
  {
    id: "animo",
    nome: "Ânimo",
    nivel: 6,
    frases: [
      "Cada série conta!",
      "Constância vence!",
      "Mais um dia vencido!",
      "Você não desistiu!",
    ],
  },
  {
    id: "forca",
    nome: "Força",
    nivel: 16,
    frases: ["Monstro!", "Nível bruto!", "Esse é o caminho!", "Ferro pago!"],
  },
  {
    id: "lenda",
    nome: "Lenda",
    nivel: 45,
    frases: [
      "Lendário!",
      "Imparável!",
      "Ninguém te segura!",
      "Disciplina é tudo!",
    ],
  },
];

export function frasesDisponiveis(nivel: number): string[] {
  return [
    ...FRASES_BASE,
    ...PACOTES_FRASES.filter((p) => p.nivel <= nivel).flatMap((p) => p.frases),
  ];
}