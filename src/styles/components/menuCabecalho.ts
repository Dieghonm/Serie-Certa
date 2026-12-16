import { StyleSheet } from "react-native";
import { cores, espacamentos, raios } from "@/styles/tema";

export const estilosMenuCabecalho = StyleSheet.create({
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
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    alignItems: "flex-end",
    paddingHorizontal: espacamentos.medio,
  },
  cartao: {
    width: 230,
    backgroundColor: cores.cartaoSolido,
    borderRadius: raios.grande,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: espacamentos.pequeno,
    gap: 2,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: raios.medio,
  },
  itemAtivo: { backgroundColor: cores.primariaClara },
  icone: { fontSize: 18 },
  textoItem: { color: cores.texto, fontSize: 16, fontWeight: "700" },
  textoItemAtivo: { color: cores.primaria },
});