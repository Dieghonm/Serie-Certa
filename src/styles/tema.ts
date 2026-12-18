import { useMemo } from "react";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { NOMES_TEMA, type NomeTema, useNomeTema } from "@/utils/preferencias";

export type Cores = {
  primaria: string;
  primariaClara: string;
  textoSobrePrimaria: string;

  azul: string;
  azulClaro: string;

  fundo: string;
  fundoBase: string;
  veu: string;

  cartao: string;
  superficie: string;
  borda: string;

  cartaoSolido: string;

  texto: string;
  textoSecundario: string;

  perigo: string;
  perigoClaro: string;
  textoSobrePerigo: string;

  header: string;
  textoHeader: string;
  textoHeaderSecundario: string;
  superficieHeader: string;
  bordaHeader: string;
  destaqueHeader: string;
  textoSobreDestaqueHeader: string;
};

function comAlfa(hex: string, alfa: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alfa})`;
}

type BasePaleta = {
  primaria: string;
  notas: string;
  fundoBase: string;
  cartao: string;
  header: string;
};

function paletaEscura({ primaria, notas, fundoBase, cartao, header }: BasePaleta): Cores {
  return {
    primaria,
    primariaClara: comAlfa(primaria, 0.22),
    textoSobrePrimaria: "#1B1410",

    azul: notas,
    azulClaro: comAlfa(notas, 0.22),

    fundo: "transparent",
    fundoBase,
    veu: comAlfa(fundoBase, 0.35),

    cartao: comAlfa(cartao, 0.78),
    superficie: "rgba(255, 255, 255, 0.09)",
    borda: "rgba(255, 255, 255, 0.18)",

    cartaoSolido: cartao,

    texto: "#FFFFFF",
    textoSecundario: "rgba(255, 255, 255, 0.72)",

    perigo: "#FF6B81",
    perigoClaro: "rgba(255, 107, 129, 0.18)",
    textoSobrePerigo: "#FFFFFF",

    header,
    textoHeader: "#FFFFFF",
    textoHeaderSecundario: "rgba(255, 255, 255, 0.74)",
    superficieHeader: "rgba(255, 255, 255, 0.13)",
    bordaHeader: "rgba(255, 255, 255, 0.24)",
    destaqueHeader: primaria,
    textoSobreDestaqueHeader: "#1B1410",
  };
}

const laranja = paletaEscura({
  primaria: "#FFA05C",
  notas: "#7CC4FF",
  fundoBase: "#5A2316",
  cartao: "#6E3321",
  header: "#7A3922",
});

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

const oceano = paletaEscura({
  primaria: "#5CCBFF",
  notas: "#FFB35C",
  fundoBase: "#0E3B5E",
  cartao: "#15507F",
  header: "#175C92",
});

const floresta = paletaEscura({
  primaria: "#6FE3A0",
  notas: "#7CC4FF",
  fundoBase: "#14452F",
  cartao: "#1D5C3F",
  header: "#236C49",
});

const rosa = paletaEscura({
  primaria: "#FF86BF",
  notas: "#8FC2FF",
  fundoBase: "#5B1E40",
  cartao: "#732A52",
  header: "#86335F",
});

const dourado = paletaEscura({
  primaria: "#FFCB47",
  notas: "#7CC4FF",
  fundoBase: "#524413",
  cartao: "#675619",
  header: "#75621D",
});

export type TomTema = "escuro" | "claro";

type Tema = {
  nome: NomeTema;
  tom: TomTema;
  cores: Cores;
  coresBoneco: { corpo: string; cabelo: string };
};

const BONECO_ESCURO = { corpo: "#5A5A5A", cabelo: "#D2D2D2" };
const BONECO_ROXO = { corpo: "#9C8FBC", cabelo: "#6F5F99" };

const temas: Record<NomeTema, Tema> = {
  escuro: {
    nome: "escuro",
    tom: "escuro",
    cores: laranja,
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
    cores: oceano,
    coresBoneco: BONECO_ESCURO,
  },
  verde: {
    nome: "verde",
    tom: "escuro",
    cores: floresta,
    coresBoneco: BONECO_ESCURO,
  },
  rosa: {
    nome: "rosa",
    tom: "escuro",
    cores: rosa,
    coresBoneco: BONECO_ESCURO,
  },
  dourado: {
    nome: "dourado",
    tom: "escuro",
    cores: dourado,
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