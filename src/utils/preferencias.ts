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

export function lerGenero(): Genero {
  return ler(CHAVE_GENERO) === "female" ? "female" : "male";
}

export function salvarGenero(genero: Genero): void {
  gravar(CHAVE_GENERO, genero);
  ouvintes.forEach((avisar) => avisar());
}

/** Atualiza a tela na hora quando o boneco muda. */
export function useGenero(): Genero {
  return useSyncExternalStore(assinar, lerGenero, lerGenero);
}

export function lerTema(): NomeTema {
  return ler(CHAVE_TEMA) === "roxo" ? "roxo" : "escuro";
}

export function salvarTema(tema: NomeTema): void {
  gravar(CHAVE_TEMA, tema);
}