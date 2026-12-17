import { criarEstilos, raios } from "@/styles/tema";

export const useEstilosSeletor = criarEstilos((cores) => ({
  container: {
    flexDirection: "row",
    gap: 4,
    padding: 4,
    borderRadius: raios.medio,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  opcao: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: raios.pequeno,
    alignItems: "center",
  },
  opcaoAtiva: { backgroundColor: cores.primaria },
  texto: { color: cores.textoSecundario, fontWeight: "700", fontSize: 14 },
  textoAtivo: { color: cores.textoSobrePrimaria, fontWeight: "800" },
}));