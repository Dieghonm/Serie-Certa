import { StyleSheet } from "react-native";
import { cores } from "@/styles/tema";

const cobrir = {
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
} as const;

export const estilosFundoTela = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: cores.fundoBase },
  imagem: cobrir,

  veu: { ...cobrir, backgroundColor: cores.veu },
});