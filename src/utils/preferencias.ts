import { useSyncExternalStore } from "react";
import { gravar, ler } from "@/utils/chaveValor";

export type Genero = "male" | "female";
export type NomeTema = "escuro" | "roxo";

const CHAVE_GENERO = "serie-certa:genero";
const CHAVE_TEMA = "serie-certa:tema";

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

let temaAtual: NomeTema | null = null;

export function lerTema(): NomeTema {
  if (temaAtual === null) {
    temaAtual = ler(CHAVE_TEMA) === "roxo" ? "roxo" : "escuro";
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