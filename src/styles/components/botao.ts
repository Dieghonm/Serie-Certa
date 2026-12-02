import { StyleSheet } from "react-native";
import { cores, espacamentos, raios } from "@/styles/tema";

export const estilosBotao = StyleSheet.create({
  base: {
    backgroundColor: cores.primaria,
    paddingVertical: 16,
    paddingHorizontal: espacamentos.medio,
    borderRadius: raios.grande,
    alignItems: "center",
    shadowColor: cores.primaria,
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  secundario: {
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    shadowOpacity: 0,
    elevation: 0,
  },
  perigo: {
    backgroundColor: cores.perigoClaro,
    borderWidth: 1,
    borderColor: cores.perigo,
    shadowOpacity: 0,
    elevation: 0,
  },
  texto: {
    color: cores.textoSobrePrimaria,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  textoSecundario: { color: cores.texto },
  textoPerigo: { color: cores.perigo },
});