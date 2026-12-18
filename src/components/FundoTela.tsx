import { ReactNode } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { PadraoFundo } from "@/components/PadraoFundo";
import { useEstilosFundoTela } from "@/styles/components/fundoTela";
import { direcaoDegrade, useFundo } from "@/styles/fundos";
import { useTema } from "@/styles/tema";

const VEU_FORTE_ESCURO = "rgba(11, 15, 20, 0.72)";
const VEU_FORTE_CLARO = "rgba(233, 229, 243, 0.72)";

export function FundoTela({ children }: { children: ReactNode }) {
  const estilos = useEstilosFundoTela();
  const { cores, tom } = useTema();
  const fundo = useFundo();

  const veu =
    fundo.tom === tom
      ? cores.veu
      : tom === "escuro"
        ? VEU_FORTE_ESCURO
        : VEU_FORTE_CLARO;

  return (
    <View style={estilos.raiz}>
      {fundo.imagem !== undefined && (
        <Image
          source={fundo.imagem}
          style={estilos.imagem}
          contentFit="cover"
          transition={200}
        />
      )}
      {fundo.degrade !== undefined && (
        <LinearGradient
          colors={fundo.degrade}
          {...direcaoDegrade(fundo)}
          style={estilos.imagem}
        />
      )}
      {fundo.padrao !== undefined && <PadraoFundo padrao={fundo.padrao} />}
      <View style={[estilos.veu, { backgroundColor: veu }]} />
      {children}
    </View>
  );
}