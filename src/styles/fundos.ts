import type { TomTema } from "@/styles/tema";
import { useFundoSalvo, useNomeTema } from "@/utils/preferencias";

export type PadraoFundo = {
  tipo: "cachorro" | "gato" | "porquinho" | "escovado" | "vitreo";
  cor: string;
  detalhe: string;
  opacidade: number;
};

export type Fundo = {
  id: string;
  nome: string;
  tom: TomTema;
  imagem?: number;
  degrade?: readonly [string, string, ...string[]];
  diagonal?: boolean;
  padrao?: PadraoFundo;
};

export const FUNDOS: Fundo[] = [
  {
    id: "escuro",
    nome: "Academia",
    tom: "escuro",
    imagem: require("../../assets/images/fundo.jpg"),
  },
  {
    id: "roxo",
    nome: "Lilás",
    tom: "claro",
    imagem: require("../../assets/images/fundo-roxo.jpg"),
  },
  {
    id: "terracota",
    nome: "Terracota",
    tom: "escuro",
    degrade: ["#5A2316", "#B0552F", "#F29A62"],
  },
  { id: "grafite", nome: "Grafite", tom: "escuro", degrade: ["#0B0F14", "#1F2937"] },
  {
    id: "porquinho",
    nome: "Porquinho",
    tom: "escuro",
    degrade: ["#8E2F5C", "#D45B8C", "#F08AB0"],
    padrao: { tipo: "porquinho", cor: "#FFFFFF", detalhe: "#D45B8C", opacidade: 0.22 },
  },
  {
    id: "oceano",
    nome: "Oceano",
    tom: "escuro",
    degrade: ["#0E3B5E", "#1F7FB8", "#5CCBFF"],
  },
  {
    id: "gato",
    nome: "Gato",
    tom: "escuro",
    degrade: ["#2B2F5A", "#5B5F9F", "#A59FD6"],
    padrao: { tipo: "gato", cor: "#FFFFFF", detalhe: "#4A4E86", opacidade: 0.16 },
  },
  {
    id: "floresta",
    nome: "Floresta",
    tom: "escuro",
    degrade: ["#14452F", "#2F9A66", "#6FE3A0"],
  },
  {
    id: "entardecer",
    nome: "Entardecer",
    tom: "escuro",
    degrade: ["#1D0B2E", "#7A2E5A", "#D9604A"],
  },
  {
    id: "cachorro",
    nome: "Cachorro",
    tom: "escuro",
    degrade: ["#4A2E1A", "#8A5A33", "#C48A52"],
    padrao: { tipo: "cachorro", cor: "#FFFFFF", detalhe: "#7A4A28", opacidade: 0.16 },
  },
  {
    id: "framboesa",
    nome: "Framboesa",
    tom: "escuro",
    degrade: ["#5B1E40", "#B23B78", "#F27BB0"],
  },
  {
    id: "aurora",
    nome: "Aurora",
    tom: "escuro",
    degrade: ["#06142E", "#3B2A86", "#B0397A"],
  },
  {
    id: "metal",
    nome: "Metalizado",
    tom: "escuro",
    diagonal: true,
    degrade: ["#232A33", "#667384", "#B4BFCC", "#667384", "#2B323B", "#8B97A6", "#2A3039"],
    padrao: { tipo: "escovado", cor: "#FFFFFF", detalhe: "#000000", opacidade: 0.07 },
  },
  {
    id: "ouro",
    nome: "Ouro",
    tom: "escuro",
    degrade: ["#524413", "#9C7C1F", "#E0B53A"],
  },
  {
    id: "lenda",
    nome: "Lenda",
    tom: "escuro",
    diagonal: true,
    degrade: ["#0A0418", "#2E1566", "#7F5BD0", "#C9B3FF", "#6B45BE", "#241150", "#0A0418"],
    padrao: { tipo: "vitreo", cor: "#FFFFFF", detalhe: "#000000", opacidade: 1 },
  },
  {
    id: "esmeralda",
    nome: "Esmeralda",
    tom: "escuro",
    degrade: ["#04261B", "#0E7A55", "#5FE0B0"],
  },
  {
    id: "safira",
    nome: "Safira",
    tom: "escuro",
    degrade: ["#061233", "#1B3FA8", "#6FA3FF"],
  },
  {
    id: "rubi",
    nome: "Rubi",
    tom: "escuro",
    degrade: ["#2B0610", "#9E1B3A", "#FF6F8E"],
  },
  {
    id: "cristal",
    nome: "Cristal",
    tom: "escuro",
    diagonal: true,
    degrade: ["#07222F", "#1E7FA0", "#BFEFFF", "#2A8FB0", "#082A38"],
    padrao: { tipo: "vitreo", cor: "#FFFFFF", detalhe: "#000000", opacidade: 1 },
  },
];

export function direcaoDegrade(fundo: Fundo): {
  start: { x: number; y: number };
  end: { x: number; y: number };
} {
  return fundo.diagonal
    ? { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } }
    : { start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } };
}

export function useFundo(): Fundo {
  const salvo = useFundoSalvo();
  const tema = useNomeTema();
  const padrao = tema === "roxo" ? "roxo" : "escuro";
  const id = salvo ?? padrao;
  return FUNDOS.find((f) => f.id === id) ?? FUNDOS[0];
}