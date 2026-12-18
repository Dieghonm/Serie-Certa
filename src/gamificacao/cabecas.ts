export type AjusteCabeca = {
  escala: number;
  deslocamentoY: number;
};

export type ImagensCabeca = {
  frente: number;
  verso: number;
};

export type OpcaoCabeca = {
  id: string;
  nome: string;
  nivel: number;
  imagens?: ImagensCabeca;
  ajuste?: AjusteCabeca;
};

export const AJUSTE_PADRAO: AjusteCabeca = { escala: 2.1, deslocamentoY: 0 };

const AJUSTE_CHAPEU: AjusteCabeca = { escala: 2.5, deslocamentoY: -0.2 };

export const CABECAS: OpcaoCabeca[] = [
  { id: "padrao", nome: "Padrão", nivel: 1 },
  {
    id: "frango",
    nome: "Frango",
    nivel: 2,
    imagens: {
      // frente: require("../../assets/cabecas/frango_frente.png"),
      frente: require("../../assets/cabecas/frango_frente.png"),
      verso: require("../../assets/cabecas/frango_verso.png"),
    },
  },
  {
    id: "porco",
    nome: "Porco",
    nivel: 19,
    imagens: {
      frente: require("../../assets/cabecas/porco_frente.png"),
      verso: require("../../assets/cabecas/porco_verso.png"),
    },
  },
  {
    id: "gato",
    nome: "Gato",
    nivel: 30,
    imagens: {
      frente: require("../../assets/cabecas/gato_frente.png"),
      verso: require("../../assets/cabecas/gato_verso.png"),
    },
  },
  {
    id: "cachorro",
    nome: "Cachorro",
    nivel: 51,
    imagens: {
      frente: require("../../assets/cabecas/cachorro_frente.png"),
      verso: require("../../assets/cabecas/cachorro_verso.png"),
    },
  },
  {
    id: "rinoceronte",
    nome: "Rinoceronte",
    nivel: 65,
    imagens: {
      frente: require("../../assets/cabecas/rinoceronte_frente.png"),
      verso: require("../../assets/cabecas/rinoceronte_verso.png"),
    },
  },
  {
    id: "chapeu-chopper",
    nome: "Chapéu Chopper",
    nivel: 77,
    imagens: {
      frente: require("../../assets/cabecas/chapeu_chopper_frente.png"),
      verso: require("../../assets/cabecas/chapeu_chopper_verso.png"),
    },
    ajuste: AJUSTE_CHAPEU,
  },
  {
    id: "chapeu-palha",
    nome: "Chapéu de Palha",
    nivel: 97,
    imagens: {
      frente: require("../../assets/cabecas/chapeu_palha_luffy_frente.png"),
      verso: require("../../assets/cabecas/chapeu_palha_luffy_verso.png"),
    },
    ajuste: AJUSTE_CHAPEU,
  },
];

export function cabecaPorId(id: string | null): OpcaoCabeca | undefined {
  return CABECAS.find((c) => c.id === id);
}