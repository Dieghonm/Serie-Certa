import { useSyncExternalStore } from "react";

export type Popup = {
  titulo: string;
  mensagem?: string;
  acao?: string;
  destrutivo: boolean;
  // Se existir, o popup é uma confirmação (com botão Cancelar).
  aoConfirmar?: () => void;
};

let atual: Popup | null = null;
const fila: Popup[] = [];
const ouvintes = new Set<() => void>();

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

function lerAtual(): Popup | null {
  return atual;
}

function notificar() {
  ouvintes.forEach((ouvinte) => ouvinte());
}

function mostrar(popup: Popup) {
  if (atual === null) {
    atual = popup;
    notificar();
  } else {
    fila.push(popup);
  }
}

export function avisar(titulo: string, mensagem?: string): void {
  mostrar({ titulo, mensagem, destrutivo: false });
}

export function confirmar(
  titulo: string,
  mensagem: string,
  acao: string,
  aoConfirmar: () => void,
  destrutivo = false,
): void {
  mostrar({ titulo, mensagem, acao, destrutivo, aoConfirmar });
}

export function fecharPopup(confirmado: boolean): void {
  const fechado = atual;
  atual = fila.shift() ?? null;
  notificar();
  if (confirmado) fechado?.aoConfirmar?.();
}

export function usePopupAtual(): Popup | null {
  return useSyncExternalStore(assinar, lerAtual, lerAtual);
}