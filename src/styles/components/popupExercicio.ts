import { criarEstilos, espacamentos, raios } from "@/styles/tema";

export const useEstilosPopupExercicio = criarEstilos((cores) => ({
  fundo: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },
  folha: {
    backgroundColor: cores.cartaoSolido,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: cores.borda,
    maxHeight: "90%",
  },
  alca: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: raios.pilula,
    backgroundColor: cores.borda,
    marginTop: 10,
  },
  conteudo: {
    padding: espacamentos.grande,
    paddingBottom: 32,
    gap: 14,
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  nome: { flex: 1, color: cores.texto, fontSize: 20, fontWeight: "800" },
  botaoFechar: {
    width: 36,
    height: 36,
    borderRadius: raios.medio,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBotaoFechar: { color: cores.primaria, fontSize: 12 },
  descricao: { color: cores.textoSecundario, lineHeight: 21, fontSize: 14 },

  estatisticas: { flexDirection: "row", gap: espacamentos.pequeno },
  estatistica: {
    flex: 1,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.medio,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  valorEstatistica: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },
  rotuloEstatistica: {
    color: cores.textoSecundario,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  comentario: {
    backgroundColor: cores.superficie,
    borderLeftWidth: 3,
    borderLeftColor: cores.primaria,
    borderRadius: raios.pequeno,
    padding: 12,
    gap: 2,
  },
  rotuloComentario: {
    color: cores.primaria,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  textoComentario: { color: cores.texto, lineHeight: 20 },

  acoes: { gap: espacamentos.pequeno },

  // Margem grande para o banner não ficar colado nos botões (evita clique acidental)
  banner: {
    marginTop: espacamentos.grande,
    height: 60,
    borderRadius: raios.medio,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: cores.borda,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBanner: { color: cores.textoSecundario, fontSize: 12 },
}));