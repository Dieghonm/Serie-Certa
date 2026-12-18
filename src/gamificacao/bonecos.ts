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
    cores: { corpo: "#3A5F94", cabelo: "#A9C9F5" },
  },
  {
    id: "verde",
    nome: "Verde",
    nivel: 12,
    cores: { corpo: "#3A7552", cabelo: "#A0E0B6" },
  },
  {
    id: "rosa",
    nome: "Rosa",
    nivel: 18,
    cores: { corpo: "#8A3F66", cabelo: "#F5B0D2" },
  },
  {
    id: "dourado",
    nome: "Dourado",
    nivel: 35,
    cores: { corpo: "#8A6D2C", cabelo: "#F8DC91" },
  },
  {
    id: "lenda",
    nome: "Lenda",
    nivel: 60,
    cores: { corpo: "#3D2670", cabelo: "#D3B8FF" },
  },
];