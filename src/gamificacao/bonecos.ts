export type OpcaoBoneco = {
  id: string;
  nome: string;
  nivel: number;
  cores?: { corpo: string; cabelo: string };
};

export const BONECOS: OpcaoBoneco[] = [
  { id: "padrao", nome: "Padrão", nivel: 1 },
  {
    id: "azul",
    nome: "Azul",
    nivel: 4,
    cores: { corpo: "#2C4A73", cabelo: "#8FB8F0" },
  },
  {
    id: "verde",
    nome: "Verde",
    nivel: 12,
    cores: { corpo: "#2B5A3E", cabelo: "#8FD6A8" },
  },
  {
    id: "rosa",
    nome: "Rosa",
    nivel: 18,
    cores: { corpo: "#6B2F4F", cabelo: "#F2A0C8" },
  },
  {
    id: "dourado",
    nome: "Dourado",
    nivel: 35,
    cores: { corpo: "#6B5320", cabelo: "#F5D27A" },
  },
  {
    id: "lenda",
    nome: "Lenda",
    nivel: 60,
    cores: { corpo: "#2A1A4A", cabelo: "#C9A6FF" },
  },
];