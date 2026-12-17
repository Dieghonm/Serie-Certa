import { criarEstilos } from "@/styles/tema";

export const useEstilosCelebracao = criarEstilos((cores) => ({
  fundo: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(5, 8, 12, 0.88)",
    alignItems: "center",
    justifyContent: "center",
  },
  conteudo: {
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 24,
  },
  emoji: { fontSize: 56 },
  iconeNivel: { marginBottom: 6 },
  frase: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0.5,
    textShadowColor: cores.primaria,
    textShadowRadius: 18,
    textShadowOffset: { width: 0, height: 0 },
  },
  subtitulo: {
    color: cores.textoSecundario,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  semana: {
    color: "#FFD166",
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 4,
  },
  particula: {
    position: "absolute",
    borderRadius: 999,
  },
}));