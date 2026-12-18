import { useSyncExternalStore } from "react";
import { gravar, ler } from "@/utils/chaveValor";

export type Genero = "male" | "female";

export const NOMES_TEMA = [
  "escuro",
  "roxo",
  "azul",
  "vinho",
  "verde",
  "petroleo",
  "rosa",
  "ameixa",
  "terracota",
  "dourado",
] as const;
export type NomeTema = (typeof NOMES_TEMA)[number];

const CHAVE_GENERO = "serie-certa:genero";
const CHAVE_TEMA = "serie-certa:tema";
const CHAVE_FUNDO = "serie-certa:fundo";
const CHAVE_BONECO = "serie-certa:boneco";
const CHAVE_CABECA = "serie-certa:cabeca";

const ouvintes = new Set<() => void>();

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

function avisar() {
  ouvintes.forEach((ouvinte) => ouvinte());
}

export function lerGenero(): Genero {
  return ler(CHAVE_GENERO) === "female" ? "female" : "male";
}

export function salvarGenero(genero: Genero): void {
  gravar(CHAVE_GENERO, genero);
  avisar();
}

export function useGenero(): Genero {
  return useSyncExternalStore(assinar, lerGenero, lerGenero);
}

function ehTema(valor: string | null): valor is NomeTema {
  return valor !== null && (NOMES_TEMA as readonly string[]).includes(valor);
}

let temaAtual: NomeTema | null = null;

export function lerTema(): NomeTema {
  if (temaAtual === null) {
    const salvo = ler(CHAVE_TEMA);
    temaAtual = ehTema(salvo) ? salvo : "escuro";
  }
  return temaAtual;
}

export function salvarTema(tema: NomeTema): void {
  temaAtual = tema;
  gravar(CHAVE_TEMA, tema);
  avisar();
}

export function useNomeTema(): NomeTema {
  return useSyncExternalStore(assinar, lerTema, lerTema);
}

let fundoAtual: string | null | undefined = undefined;

export function lerFundoSalvo(): string | null {
  if (fundoAtual === undefined) {
    fundoAtual = ler(CHAVE_FUNDO);
  }
  return fundoAtual;
}

export function salvarFundo(id: string): void {
  fundoAtual = id;
  gravar(CHAVE_FUNDO, id);
  avisar();
}

export function useFundoSalvo(): string | null {
  return useSyncExternalStore(assinar, lerFundoSalvo, lerFundoSalvo);
}

let bonecoAtual: string | null | undefined = undefined;

export function lerBonecoSalvo(): string | null {
  if (bonecoAtual === undefined) {
    bonecoAtual = ler(CHAVE_BONECO);
  }
  return bonecoAtual;
}

export function salvarBoneco(id: string): void {
  bonecoAtual = id;
  gravar(CHAVE_BONECO, id);
  avisar();
}

export function useBonecoSalvo(): string | null {
  return useSyncExternalStore(assinar, lerBonecoSalvo, lerBonecoSalvo);
}

let cabecaAtual: string | null | undefined = undefined;

export function lerCabecaSalva(): string | null {
  if (cabecaAtual === undefined) {
    cabecaAtual = ler(CHAVE_CABECA);
  }
  return cabecaAtual;
}

export function salvarCabeca(id: string): void {
  cabecaAtual = id;
  gravar(CHAVE_CABECA, id);
  avisar();
}

export function useCabecaSalva(): string | null {
  return useSyncExternalStore(assinar, lerCabecaSalva, lerCabecaSalva);
}