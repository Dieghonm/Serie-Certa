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
    id: "turquesa",
    nome: "Turquesa",
    nivel: 9,
    cores: { corpo: "#1F7F7A", cabelo: "#8FEDE5" },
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
    id: "laranja",
    nome: "Laranja",
    nivel: 24,
    cores: { corpo: "#9A5424", cabelo: "#FFC08A" },
  },
  {
    id: "dourado",
    nome: "Dourado",
    nivel: 35,
    cores: { corpo: "#8A6D2C", cabelo: "#F8DC91" },
  },
  {
    id: "roxo",
    nome: "Roxo",
    nivel: 42,
    cores: { corpo: "#5E3FA8", cabelo: "#CDB8FF" },
  },
  {
    id: "prata",
    nome: "Prata",
    nivel: 55,
    cores: { corpo: "#6E7A8A", cabelo: "#E3E9F2" },
  },
  {
    id: "lenda",
    nome: "Lenda",
    nivel: 60,
    cores: { corpo: "#3D2670", cabelo: "#D3B8FF" },
  },
  {
    id: "vermelho",
    nome: "Vermelho",
    nivel: 80,
    cores: { corpo: "#9A2F3A", cabelo: "#FFA3AB" },
  },
];