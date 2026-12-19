import { criarEstilos, espacamentos, raios } from "@/styles/tema";

export const useEstilosPopup = criarEstilos((cores) => ({
  fundo: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: espacamentos.grande,
  },
  cartao: {
    width: "100%",
    maxWidth: 360,
    // Opaco: popups não podem deixar o fundo aparecer
    backgroundColor: cores.cartaoSolido,
    borderRadius: raios.grande,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: espacamentos.grande,
    gap: 12,
  },
  titulo: { color: cores.texto, fontSize: 18, fontWeight: "800" },
  mensagem: { color: cores.textoSecundario, fontSize: 15, lineHeight: 21 },
  acoes: { gap: espacamentos.pequeno, marginTop: 4 },
}));