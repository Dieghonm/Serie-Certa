import type { ImageSourcePropType } from "react-native";
import type { TomTema } from "@/styles/tema";
import { useFundoSalvo, useNomeTema } from "@/utils/preferencias";

export type Fundo = {
  id: string;
  nome: string;
  tom: TomTema;
  imagem?: ImageSourcePropType;
  degrade?: readonly [string, string, ...string[]];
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
  { id: "grafite", nome: "Grafite", tom: "escuro", degrade: ["#0B0F14", "#1F2937"] },
  { id: "oceano", nome: "Oceano", tom: "escuro", degrade: ["#041424", "#0B4F7C"] },
  { id: "floresta", nome: "Floresta", tom: "escuro", degrade: ["#04170B", "#14633A"] },
  {
    id: "entardecer",
    nome: "Entardecer",
    tom: "escuro",
    degrade: ["#1D0B2E", "#7A2E5A", "#D9604A"],
  },
  {
    id: "aurora",
    nome: "Aurora",
    tom: "escuro",
    degrade: ["#06142E", "#3B2A86", "#B0397A"],
  },
  {
    id: "ouro",
    nome: "Ouro",
    tom: "escuro",
    degrade: ["#120D03", "#5C4310", "#B58A1B"],
  },
  {
    id: "lenda",
    nome: "Lenda",
    tom: "escuro",
    degrade: ["#000000", "#1A0933", "#4A1A7A"],
  },
];

export function useFundo(): Fundo {
  const salvo = useFundoSalvo();
  const tema = useNomeTema();
  const padrao = tema === "roxo" ? "roxo" : "escuro";
  const id = salvo ?? padrao;
  return FUNDOS.find((f) => f.id === id) ?? FUNDOS[0];
}