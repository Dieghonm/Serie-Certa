import { criarEstilos, espacamentos, raios } from "@/styles/tema";

export const useEstilosMapaMuscular = criarEstilos((cores) => ({
  cartao: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.grande,
    paddingVertical: espacamentos.medio,
    gap: 12,
  },
  figuras: {
    flexDirection: "row",
    justifyContent: "center",
    gap: espacamentos.medio,
  },
  legenda: {
    flexDirection: "row",
    justifyContent: "center",
    gap: espacamentos.medio,
  },
  item: { flexDirection: "row", alignItems: "center", gap: 6 },
  ponto: { width: 8, height: 8, borderRadius: raios.pilula },
  texto: { color: cores.textoSecundario, fontSize: 12 },
}));
