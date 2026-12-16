import { ReactNode } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { estilosFundoTela as estilos } from "@/styles/components/fundoTela";
import { temaRoxo } from "@/styles/tema";

const imagemFundo = temaRoxo
  ? require("../../assets/images/fundo-roxo.jpg")
  : require("../../assets/images/fundo.jpg");

export function FundoTela({ children }: { children: ReactNode }) {
  return (
    <View style={estilos.raiz}>
      <Image source={imagemFundo} style={estilos.imagem} contentFit="cover" />
      <View style={estilos.veu} />
      {children}
    </View>
  );
}