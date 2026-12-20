import { criarEstilos, espacamentos, raios } from "@/styles/tema";

export const useEstilosBotao = criarEstilos((cores) => ({
  base: {
    minHeight: 46,
    paddingVertical: 11,
    paddingHorizontal: espacamentos.medio,
    borderRadius: raios.medio,
    borderWidth: 1,
    borderColor: cores.primaria,
    backgroundColor: cores.primaria,
    alignItems: "center",
    justifyContent: "center",
  },
  // Fundo opaco (não depende da imagem de fundo) + contorno na cor de destaque
  secundario: {
    backgroundColor: cores.cartaoSolido,
    borderColor: cores.primaria,
    borderWidth: 1.5,
  },
  perigo: {
    backgroundColor: cores.cartaoSolido,
    borderColor: cores.perigo,
    borderWidth: 1.5,
  },
  texto: {
    color: cores.textoSobrePrimaria,
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  textoSecundario: { color: cores.texto },
  textoPerigo: { color: cores.perigo },
}));