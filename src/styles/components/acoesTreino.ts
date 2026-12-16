import { StyleSheet } from "react-native";
import { cores, espacamentos, raios } from "@/styles/tema";

export const estilosAcoesTreino = StyleSheet.create({
  container: {
    gap: 12,
    marginTop: espacamentos.medio,
  },

  progresso: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.grande,
    padding: 14,
    gap: 10,
  },
  progressoTopo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressoRotulo: {
    color: cores.textoSecundario,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  progressoValor: {
    color: cores.texto,
    fontSize: 15,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },
  barra: {
    height: 6,
    borderRadius: raios.pilula,
    backgroundColor: cores.superficie,
    overflow: "hidden",
  },
  barraPreenchida: {
    height: "100%",
    borderRadius: raios.pilula,
    backgroundColor: cores.primaria,
  },

  principal: {
    minHeight: 46,
    paddingVertical: 11,
    borderRadius: raios.medio,
    borderWidth: 1,
    borderColor: cores.primaria,
    backgroundColor: cores.primaria,
    alignItems: "center",
    justifyContent: "center",
  },
  principalDesativado: {
    backgroundColor: cores.superficie,
    borderColor: cores.borda,
  },
  textoPrincipal: {
    color: cores.textoSobrePrimaria,
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  textoPrincipalDesativado: {
    color: cores.textoSecundario,
    fontSize: 14,
  },

  link: { alignSelf: "center", paddingVertical: 4 },
  textoLink: {
    color: cores.textoSecundario,
    fontSize: 13,
    fontWeight: "500",
    textDecorationLine: "underline",
  },

  divisor: {
    height: 1,
    backgroundColor: cores.borda,
    marginVertical: 4,
  },

  linhaSecundarias: { flexDirection: "row", gap: espacamentos.pequeno },
  secundario: {
    flex: 1,
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raios.medio,
    backgroundColor: cores.cartao,
  },
  iconeSecundario: { color: cores.primaria, fontSize: 14 },
  textoSecundario: { color: cores.texto, fontSize: 14, fontWeight: "500" },
});