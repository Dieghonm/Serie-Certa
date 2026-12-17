import { NIVEL_MAXIMO } from "@/gamificacao/balanceamento";

export type FormatoNivel =
  | "circulo"
  | "quadrado"
  | "hexagono"
  | "escudo"
  | "estrela"
  | "losango"
  | "octogono"
  | "coroa"
  | "chama"
  | "raio";

export type CorNivel = {
  nome: string;
  principal: string;
  textoSobre: string;
  degrade?: string[];
};

export const FORMATOS: FormatoNivel[] = [
  "circulo",
  "quadrado",
  "hexagono",
  "escudo",
  "estrela",
  "losango",
  "octogono",
  "coroa",
  "chama",
  "raio",
];

export const CORES_NIVEL: CorNivel[] = [
  { nome: "cinza", principal: "#7B8794", textoSobre: "#FFFFFF" },
  { nome: "verde", principal: "#2FB56A", textoSobre: "#FFFFFF" },
  { nome: "azul", principal: "#3D8BFD", textoSobre: "#FFFFFF" },
  { nome: "roxo", principal: "#8B5CF6", textoSobre: "#FFFFFF" },
  { nome: "rosa", principal: "#EC4899", textoSobre: "#FFFFFF" },
  { nome: "laranja", principal: "#FF7A45", textoSobre: "#0B0F14" },
  { nome: "vermelho", principal: "#E5484D", textoSobre: "#FFFFFF" },
  { nome: "dourado", principal: "#F5B82E", textoSobre: "#0B0F14" },
  { nome: "prata", principal: "#C5CDD8", textoSobre: "#0B0F14" },
  {
    nome: "arco-íris",
    principal: "#8B5CF6",
    textoSobre: "#FFFFFF",
    degrade: ["#FF4D4D", "#FFA94D", "#FFE14D", "#4DDB7A", "#4DA6FF", "#B05CFF"],
  },
];

export function corDoNivel(nivel: number): CorNivel {
  const n = Math.max(Math.floor(nivel), 1);
  return CORES_NIVEL[(n - 1) % CORES_NIVEL.length];
}

export function formatoDoNivel(nivel: number): FormatoNivel {
  const n = Math.max(Math.floor(nivel), 1);
  const indice = Math.min(Math.floor((n - 1) / 10), FORMATOS.length - 1);
  return FORMATOS[indice];
}

export function nivelBrilhante(nivel: number): boolean {
  return nivel >= NIVEL_MAXIMO;
}