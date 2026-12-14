import { StyleSheet } from "react-native";
import { cores, espacamentos, raios } from "@/styles/tema";

export const estilosContato = StyleSheet.create({
  area: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    flexGrow: 1,
    padding: espacamentos.medio,
    paddingBottom: 40,
    gap: espacamentos.pequeno,
  },
  intro: {
    color: cores.textoSecundario,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: espacamentos.pequeno,
  },
  rotulo: {
    color: cores.texto,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 4,
  },
  campo: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.grande,
    paddingVertical: 14,
    paddingHorizontal: espacamentos.medio,
    fontSize: 16,
    color: cores.texto,
  },
  campoMensagem: { minHeight: 140 },
  contador: {
    color: cores.textoSecundario,
    fontSize: 12,
    textAlign: "right",
    fontVariant: ["tabular-nums"],
    marginBottom: espacamentos.pequeno,
  },
  aviso: {
    color: cores.textoSecundario,
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: espacamentos.pequeno,
  },
  rodape: {
    marginTop: "auto",
    paddingTop: espacamentos.grande,
    alignItems: "center",
    gap: 4,
  },
  rodapeRotulo: { color: cores.textoSecundario, fontSize: 13 },
  email: {
    color: cores.primaria,
    fontSize: 15,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});