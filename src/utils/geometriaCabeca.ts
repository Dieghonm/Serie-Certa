import type { Genero } from "@/utils/preferencias";

export type Lado = "front" | "back";

export const LARGURA_BASE = 200;
export const ALTURA_BASE = 400;

type Visao = {
  vbX: number;
  vbY: number;
  vbLargura: number;
  vbAltura: number;
  caixa: { x: number; y: number; largura: number; altura: number };
};

const VISOES: Record<Genero, Record<Lado, Visao>> = {
  male: {
    front: {
      vbX: 0,
      vbY: 0,
      vbLargura: 724,
      vbAltura: 1448,
      caixa: { x: 302, y: 96.5, largura: 124.2, altura: 157.1 },
    },
    back: {
      vbX: 724,
      vbY: 0,
      vbLargura: 724,
      vbAltura: 1448,
      caixa: { x: 1021.7, y: 96.5, largura: 124.4, altura: 142.3 },
    },
  },
  female: {
    front: {
      vbX: -50,
      vbY: -40,
      vbLargura: 734,
      vbAltura: 1538,
      caixa: { x: 248.2, y: 84.8, largura: 144.9, altura: 158.6 },
    },
    back: {
      vbX: 756,
      vbY: 0,
      vbLargura: 774,
      vbAltura: 1448,
      caixa: { x: 1070.2, y: 84.8, largura: 144.9, altura: 153.2 },
    },
  },
};

export type Retangulo = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export function retanguloDaCabeca(
  genero: Genero,
  lado: Lado,
  escala: number,
): Retangulo {
  const v = VISOES[genero][lado];
  const proporcao = Math.min(LARGURA_BASE / v.vbLargura, ALTURA_BASE / v.vbAltura);
  const margemX = (LARGURA_BASE - v.vbLargura * proporcao) / 2;
  const margemY = (ALTURA_BASE - v.vbAltura * proporcao) / 2;

  return {
    left: ((v.caixa.x - v.vbX) * proporcao + margemX) * escala,
    top: ((v.caixa.y - v.vbY) * proporcao + margemY) * escala,
    width: v.caixa.largura * proporcao * escala,
    height: v.caixa.altura * proporcao * escala,
  };
}