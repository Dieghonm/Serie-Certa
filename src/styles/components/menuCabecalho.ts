import { criarEstilos, espacamentos, raios } from "@/styles/tema";

export const useEstilosMenuCabecalho = criarEstilos((cores) => ({
  botao: {
    width: 35,
    height: 35,
    marginRight: espacamentos.pequeno,
    borderRadius: raios.medio,
    backgroundColor: cores.superficieHeader,
    borderWidth: 1,
    borderColor: cores.bordaHeader,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBotao: {
    color: cores.textoHeader,
    fontSize: 22,
    lineHeight: 22,
    fontWeight: "700",
    marginTop: -5,
  },

  fundo: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "flex-end",
    paddingHorizontal: espacamentos.medio,
  },
  cartao: {
    width: 270,
    backgroundColor: cores.cartaoSolido,
    borderRadius: raios.grande,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  cabecalhoTextos: { flex: 1, gap: 2 },
  cabecalhoNivel: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: "800",
  },
  cabecalhoXp: {
    color: cores.textoSecundario,
    fontSize: 12,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },

  divisor: {
    height: 1,
    backgroundColor: cores.borda,
    marginVertical: 8,
    marginHorizontal: 6,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: raios.medio,
  },
  itemAtivo: { backgroundColor: cores.primariaClara },
  itemPressionado: { opacity: 0.7 },
  caixaIcone: {
    width: 36,
    height: 36,
    borderRadius: raios.medio,
    backgroundColor: cores.superficie,
    alignItems: "center",
    justifyContent: "center",
  },
  caixaIconeAtiva: { backgroundColor: cores.primariaClara },
  icone: { fontSize: 18 },
  textoItem: {
    flex: 1,
    color: cores.texto,
    fontSize: 16,
    fontWeight: "700",
  },
  textoItemAtivo: { color: cores.primaria },
  seta: {
    color: cores.textoSecundario,
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "700",
  },
}));
