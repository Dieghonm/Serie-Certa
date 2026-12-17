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
  secundario: {
    backgroundColor: cores.superficie,
    borderColor: cores.borda,
  },
  perigo: {
    backgroundColor: "transparent",
    borderColor: cores.perigo,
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
