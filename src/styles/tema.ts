import { useMemo } from "react";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { NOMES_TEMA, type NomeTema, useNomeTema } from "@/utils/preferencias";

const escuro = {
  primaria: "#FF7A45",
  primariaClara: "rgba(255, 122, 69, 0.18)",
  textoSobrePrimaria: "#0B0F14",

  azul: "#4C9AFF",
  azulClaro: "rgba(76, 154, 255, 0.18)",

  fundo: "transparent",
  fundoBase: "#0B0F14",
  veu: "rgba(11, 15, 20, 0.30)",

  cartao: "rgba(16, 22, 30, 0.72)",
  superficie: "rgba(255, 255, 255, 0.07)",
  borda: "rgba(255, 255, 255, 0.12)",

  cartaoSolido: "#131A22",

  texto: "#F5F7FA",
  textoSecundario: "#A3AEBD",

  perigo: "#F0566A",
  perigoClaro: "rgba(240, 86, 106, 0.14)",
  textoSobrePerigo: "#FFFFFF",

  header: "#0B0F14",
  textoHeader: "#F5F7FA",
  textoHeaderSecundario: "#A3AEBD",
  superficieHeader: "rgba(255, 255, 255, 0.07)",
  bordaHeader: "rgba(255, 255, 255, 0.12)",
  destaqueHeader: "#FF7A45",
  textoSobreDestaqueHeader: "#0B0F14",
};

export type Cores = typeof escuro;

const roxo: Cores = {
  primaria: "#4E2C99",
  primariaClara: "rgba(78, 44, 153, 0.14)",
  textoSobrePrimaria: "#FFFFFF",

  azul: "#2B6CB0",
  azulClaro: "rgba(43, 108, 176, 0.14)",

  fundo: "transparent",
  fundoBase: "#D8D2E6",
  veu: "transparent",

  cartao: "rgba(236, 232, 245, 0.86)",
  superficie: "rgba(70, 40, 130, 0.08)",
  borda: "rgba(70, 40, 130, 0.18)",

  cartaoSolido: "#E9E5F3",

  texto: "#221A38",
  textoSecundario: "#554C70",

  perigo: "#B3243F",
  perigoClaro: "rgba(179, 36, 63, 0.10)",
  textoSobrePerigo: "#FFFFFF",

  header: "#3D2478",
  textoHeader: "#FFFFFF",
  textoHeaderSecundario: "#CBBDF0",
  superficieHeader: "rgba(255, 255, 255, 0.12)",
  bordaHeader: "rgba(255, 255, 255, 0.22)",
  destaqueHeader: "#D9C9FF",
  textoSobreDestaqueHeader: "#2A1760",
};

function comAlfa(hex: string, alfa: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alfa})`;
}

function paletaEscura(primaria: string, notas: string = escuro.azul): Cores {
  return {
    ...escuro,
    primaria,
    primariaClara: comAlfa(primaria, 0.18),
    azul: notas,
    azulClaro: comAlfa(notas, 0.18),
    destaqueHeader: primaria,
  };
}

export type TomTema = "escuro" | "claro";

type Tema = {
  nome: NomeTema;
  tom: TomTema;
  cores: Cores;
  coresBoneco: { corpo: string; cabelo: string };
};

const BONECO_ESCURO = { corpo: "#3F3F3F", cabelo: "#BEBEBE" };
const BONECO_ROXO = { corpo: "#9C8FBC", cabelo: "#6F5F99" };

const temas: Record<NomeTema, Tema> = {
  escuro: {
    nome: "escuro",
    tom: "escuro",
    cores: escuro,
    coresBoneco: BONECO_ESCURO,
  },
  roxo: {
    nome: "roxo",
    tom: "claro",
    cores: roxo,
    coresBoneco: BONECO_ROXO,
  },
  azul: {
    nome: "azul",
    tom: "escuro",
    cores: paletaEscura("#4C9AFF", "#FF7A45"),
    coresBoneco: BONECO_ESCURO,
  },
  verde: {
    nome: "verde",
    tom: "escuro",
    cores: paletaEscura("#2FB56A"),
    coresBoneco: BONECO_ESCURO,
  },
  rosa: {
    nome: "rosa",
    tom: "escuro",
    cores: paletaEscura("#EC4899"),
    coresBoneco: BONECO_ESCURO,
  },
  dourado: {
    nome: "dourado",
    tom: "escuro",
    cores: paletaEscura("#F5B82E"),
    coresBoneco: BONECO_ESCURO,
  },
};

const NOME_PALETA: Record<NomeTema, string> = {
  escuro: "Laranja",
  roxo: "Lilás",
  azul: "Oceano",
  verde: "Floresta",
  rosa: "Rosa",
  dourado: "Dourado",
};

export const PALETAS: { id: NomeTema; nome: string; cores: Cores }[] = NOMES_TEMA.map(
  (id) => ({ id, nome: NOME_PALETA[id], cores: temas[id].cores }),
);

export function useTema(): Tema {
  return temas[useNomeTema()];
}

type EstiloBase = ViewStyle | TextStyle | ImageStyle;

export function criarEstilos<T extends Record<string, EstiloBase>>(
  fabrica: (cores: Cores) => T,
) {
  return function useEstilos(): T {
    const { cores } = useTema();
    return useMemo(() => StyleSheet.create(fabrica(cores)) as T, [cores]);
  };
}

export const espacamentos = {
  pequeno: 8,
  medio: 16,
  grande: 24,
} as const;

export const raios = {
  pequeno: 8,
  medio: 14,
  grande: 20,
  pilula: 999,
} as const;