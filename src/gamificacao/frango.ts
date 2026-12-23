// Cabeça e título "Frango": ganhos ao abandonar um treino.
import { tituloDoNivel, type Titulo } from "@/gamificacao/recompensas";
import { gravar, ler } from "@/utils/chaveValor";
import { salvarCabeca } from "@/utils/preferencias";

const CHAVE_GANHOU = "serie-certa:frango";
const CHAVE_ATE = "serie-certa:frango-ate";
const DURACAO_TITULO = 48 * 60 * 60 * 1000;
export const MINIMO_FRANGO = 2;

export function ganharFrango(agora = Date.now()): void {
  gravar(CHAVE_GANHOU, "1");
  gravar(CHAVE_ATE, String(agora + DURACAO_TITULO));
  salvarCabeca("frango");
}

export function frangoDesbloqueado(): boolean {
  return ler(CHAVE_GANHOU) === "1";
}

export function encerrarTituloFrango(): void {
  gravar(CHAVE_ATE, "0");
}

export function tituloAtual(nivel: number, agora = Date.now()): Titulo {
  if (Number(ler(CHAVE_ATE) ?? 0) > agora) return { id: "frango", nome: "Frango", nivel: 1 };
  return tituloDoNivel(nivel);
}
