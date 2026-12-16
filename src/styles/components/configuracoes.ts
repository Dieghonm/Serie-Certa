import { StyleSheet } from "react-native";
import { cores, espacamentos, raios } from "@/styles/tema";

export const estilosConfiguracoes = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    alignItems: "center",
    justifyContent: "center",
    padding: espacamentos.grande,
  },
  cartao: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: cores.cartaoSolido,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.grande,
    padding: espacamentos.grande,
    gap: espacamentos.grande,
  },
  titulo: { color: cores.texto, fontSize: 18, fontWeight: "700" },
  opcao: { gap: espacamentos.pequeno },
  rotulo: { color: cores.textoSecundario, fontSize: 13 },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lado: { flex: 1, color: cores.textoSecundario, fontSize: 15, textAlign: "center" },
  ladoAtivo: { color: cores.texto, fontWeight: "700" },
});