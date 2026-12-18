import { NIVEL_MAXIMO } from "@/gamificacao/balanceamento";

export type FormatoNivel =
  | "anilha"
  | "haltere"
  | "kettlebell"
  | "escudo"
  | "estrela"
  | "trofeu"
  | "chama"
  | "coroa"
  | "raio"
  | "diamante";

export type CorNivel = {
  nome: string;
  principal: string;
  textoSobre: string;
  degrade?: string[];
};

export const FORMATOS: FormatoNivel[] = [
  "anilha",
  "haltere",
  "kettlebell",
  "escudo",
  "estrela",
  "trofeu",
  "chama",
  "coroa",
  "raio",
  "diamante",
];

export const CORES_NIVEL: CorNivel[] = [
  { nome: "aço", principal: "#8A97A8", textoSobre: "#0B0F14" },
  { nome: "verde", principal: "#34C77B", textoSobre: "#FFFFFF" },
  { nome: "azul", principal: "#3D8BFD", textoSobre: "#FFFFFF" },
  { nome: "turquesa", principal: "#19C3B5", textoSobre: "#0B0F14" },
  { nome: "roxo", principal: "#8B5CF6", textoSobre: "#FFFFFF" },
  { nome: "rosa", principal: "#EC4899", textoSobre: "#FFFFFF" },
  { nome: "laranja", principal: "#FF8A3D", textoSobre: "#0B0F14" },
  { nome: "vermelho", principal: "#E5484D", textoSobre: "#FFFFFF" },
  { nome: "dourado", principal: "#F5B82E", textoSobre: "#0B0F14" },
  {
    nome: "arco-íris",
    principal: "#A35CFF",
    textoSobre: "#FFFFFF",
    degrade: ["#FF4FA3", "#FFB23D", "#3DDCB0", "#4D8DFF", "#A35CFF"],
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