export type OpcaoConfete = {
  id: string;
  nome: string;
  nivel: number;
  cores: string[];
};

export const CONFETES: OpcaoConfete[] = [
  {
    id: "padrao",
    nome: "Padrão",
    nivel: 1,
    cores: ["#FF7A45", "#FFD166", "#FFFFFF", "#EF476F", "#4CC9F0"],
  },
  {
    id: "neon",
    nome: "Neon",
    nivel: 7,
    cores: ["#39FF14", "#00F5FF", "#FF00E5", "#FFF200", "#FFFFFF"],
  },
  {
    id: "dourado",
    nome: "Dourado",
    nivel: 22,
    cores: ["#FFD700", "#FFC300", "#FFE680", "#FFFFFF", "#FFB000"],
  },
  {
    id: "gelo",
    nome: "Gelo",
    nivel: 33,
    cores: ["#A8E6FF", "#FFFFFF", "#7CC8FF", "#D6F3FF", "#4DA6FF"],
  },
  {
    id: "arcoiris",
    nome: "Arco-íris",
    nivel: 55,
    cores: ["#FF4D4D", "#FFE14D", "#4DDB7A", "#4DA6FF", "#B05CFF"],
  },
];

export function confeteDoNivel(nivel: number): OpcaoConfete {
  return CONFETES.filter((c) => c.nivel <= nivel).reduce((melhor, atual) =>
    atual.nivel >= melhor.nivel ? atual : melhor,
  CONFETES[0]);
}