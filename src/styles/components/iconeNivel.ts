import { criarEstilos, raios } from "@/styles/tema";

export const useEstilosIconeNivel = criarEstilos(() => ({
  centro: {
    alignItems: "center",
    justifyContent: "center",
  },
  halo: {
    position: "absolute",
    borderRadius: raios.pilula,
  },
  sobreposicao: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  numero: {
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },
  sombraTexto: {
    textShadowColor: "rgba(0, 0, 0, 0.55)",
    textShadowRadius: 3,
    textShadowOffset: { width: 0, height: 1 },
  },
}));