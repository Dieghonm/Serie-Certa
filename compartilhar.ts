import { StyleSheet } from "react-native";
import { cores, espacamentos, raios } from "@/styles/tema";

export const estilosCompartilhar = StyleSheet.create({
  area: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    flexGrow: 1,
    padding: espacamentos.medio,
    paddingBottom: 40,
    gap: espacamentos.pequeno,
  },
  rotulo: { color: cores.texto, fontSize: 18, fontWeight: "800" },
  dica: { color: cores.textoSecundario, fontSize: 13, lineHeight: 19 },
  vazio: {
    color: cores.textoSecundario,
    textAlign: "center",
    marginVertical: espacamentos.medio,
  },
  lista: { gap: 12, marginTop: 4 },
  divisor: {
    height: 1,
    backgroundColor: cores.borda,
    marginVertical: espacamentos.medio,
  },

  campoCodigo: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.grande,
    padding: espacamentos.medio,
    minHeight: 110,
    fontSize: 14,
    color: cores.texto,
  },
  linkColar: { alignSelf: "flex-start", paddingVertical: 4 },
  textoLinkColar: {
    color: cores.primaria,
    fontSize: 14,
    fontWeight: "700",
    textDecorationLine: "underline",
  },

  fundoModal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: espacamentos.grande,
  },
  cartaoModal: {
    width: "100%",
    backgroundColor: cores.cartaoSolido,
    borderRadius: raios.grande,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: espacamentos.grande,
    gap: 12,
  },
  tituloModal: { color: cores.texto, fontSize: 20, fontWeight: "800" },
  caixaCodigo: {
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.medio,
    padding: 12,
    maxHeight: 180,
  },
  textoCodigo: { color: cores.texto, fontSize: 13, lineHeight: 18 },
});