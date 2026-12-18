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
    id: "foco",
    nome: "Foco",
    nivel: 8,
    frases: [
      "Mente forte!",
      "Um passo de cada vez!",
      "Treino feito, cabeça leve!",
      "Rotina é poder!",
    ],
  },
  {
    id: "forca",
    nome: "Força",
    nivel: 17,
    frases: ["Monstro!", "Nível bruto!", "Esse é o caminho!", "Ferro pago!"],
  },
  {
    id: "garra",
    nome: "Garra",
    nivel: 24,
    frases: [
      "Sem moleza!",
      "Suor bem investido!",
      "Hoje foi dia de garra!",
      "Pesado e firme!",
    ],
  },
  {
    id: "resistencia",
    nome: "Resistência",
    nivel: 32,
    frases: [
      "Fôlego de campeão!",
      "Aguentou firme!",
      "Resistência é tudo!",
      "Mais forte que ontem!",
    ],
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
  {
    id: "imortal",
    nome: "Imortal",
    nivel: 70,
    frases: [
      "Inabalável!",
      "Seu nome é constância!",
      "Anos de ferro!",
      "Respeito total!",
    ],
  },
  {
    id: "gloria",
    nome: "Glória",
    nivel: 88,
    frases: [
      "Glória eterna!",
      "Você é o exemplo!",
      "No topo da montanha!",
      "Mestre da disciplina!",
    ],
  },
];

export function frasesDisponiveis(nivel: number): string[] {
  return [
    ...FRASES_BASE,
    ...PACOTES_FRASES.filter((p) => p.nivel <= nivel).flatMap((p) => p.frases),
  ];
}