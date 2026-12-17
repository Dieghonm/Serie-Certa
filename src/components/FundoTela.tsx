import { ReactNode } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { useEstilosFundoTela } from "@/styles/components/fundoTela";
import { useTema } from "@/styles/tema";

const fundoEscuro = require("../../assets/images/fundo.jpg");
const fundoRoxo = require("../../assets/images/fundo-roxo.jpg");

export function FundoTela({ children }: { children: ReactNode }) {
  const estilos = useEstilosFundoTela();
  const { nome } = useTema();

  return (
    <View style={estilos.raiz}>
      <Image
        source={nome === "roxo" ? fundoRoxo : fundoEscuro}
        style={estilos.imagem}
        contentFit="cover"
        transition={200}
      />
      <View style={estilos.veu} />
      {children}
    </View>
  );
}