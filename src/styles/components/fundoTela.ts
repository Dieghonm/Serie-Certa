import { criarEstilos } from "@/styles/tema";

const cobrir = {
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
} as const;

export const useEstilosFundoTela = criarEstilos((cores) => ({
  raiz: { flex: 1, backgroundColor: cores.fundoBase },
  imagem: cobrir,

  veu: { ...cobrir, backgroundColor: cores.veu },
}));