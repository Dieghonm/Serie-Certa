import {
  NIVEL_MAXIMO,
  XP_AUMENTO_POR_NIVEL,
  XP_NIVEIS_INICIAIS,
  XP_NIVEL_SEGUINTE,
} from "@/gamificacao/balanceamento";

export type InfoNivel = {
  nivel: number;
  xpTotal: number;
  xpNoNivel: number;
  xpNecessario: number;
  progresso: number;
  maximo: boolean;
};

export function xpParaProximoNivel(nivel: number): number {
  if (nivel >= NIVEL_MAXIMO) return 0;
  const n = Math.max(Math.floor(nivel), 1);
  if (n <= XP_NIVEIS_INICIAIS.length) return XP_NIVEIS_INICIAIS[n - 1];
  return (
    XP_NIVEL_SEGUINTE +
    XP_AUMENTO_POR_NIVEL * (n - XP_NIVEIS_INICIAIS.length - 1)
  );
}

const ACUMULADO: number[] = [0];
for (let nivel = 1; nivel < NIVEL_MAXIMO; nivel += 1) {
  ACUMULADO.push(ACUMULADO[nivel - 1] + xpParaProximoNivel(nivel));
}

export function xpTotalDoNivel(nivel: number): number {
  const n = Math.min(Math.max(Math.floor(nivel), 1), NIVEL_MAXIMO);
  return ACUMULADO[n - 1];
}

export function calcularNivel(xpTotal: number): InfoNivel {
  const xp = Number.isFinite(xpTotal) ? Math.max(0, Math.floor(xpTotal)) : 0;

  let nivel = 1;
  while (nivel < NIVEL_MAXIMO && xp >= ACUMULADO[nivel]) nivel += 1;

  const xpNoNivel = xp - ACUMULADO[nivel - 1];
  const xpNecessario = xpParaProximoNivel(nivel);
  const maximo = nivel >= NIVEL_MAXIMO;

  return {
    nivel,
    xpTotal: xp,
    xpNoNivel,
    xpNecessario,
    progresso: maximo ? 1 : xpNoNivel / xpNecessario,
    maximo,
  };
}