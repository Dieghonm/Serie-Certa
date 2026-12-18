export type OpcaoConfete = {
  id: string;
  nome: string;
  cores: string[];
};

export const CONFETES: OpcaoConfete[] = [
  {
    id: "padrao",
    nome: "Padrão",
    cores: ["#FF7A45", "#FFD166", "#FFFFFF", "#EF476F", "#4CC9F0"],
  },
  {
    id: "neon",
    nome: "Neon",
    cores: ["#39FF14", "#00F5FF", "#FF00E5", "#FFF200", "#FFFFFF"],
  },
  {
    id: "dourado",
    nome: "Dourado",
    cores: ["#FFD700", "#FFC300", "#FFE680", "#FFFFFF", "#FFB000"],
  },
  {
    id: "gelo",
    nome: "Gelo",
    cores: ["#A8E6FF", "#FFFFFF", "#7CC8FF", "#D6F3FF", "#4DA6FF"],
  },
  {
    id: "arcoiris",
    nome: "Arco-íris",
    cores: ["#FF4D4D", "#FFE14D", "#4DDB7A", "#4DA6FF", "#B05CFF"],
  },
];

export function confeteAleatorio(): OpcaoConfete {
  return CONFETES[Math.floor(Math.random() * CONFETES.length)];
}