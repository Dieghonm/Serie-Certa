import { Pressable, Text } from "react-native";
import { useEstilosBotao } from "@/styles/components/botao";

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: "primario" | "secundario" | "perigo";
};

export function Botao({ titulo, onPress, variante = "primario" }: Props) {
  const secundario = variante === "secundario";
  const perigo = variante === "perigo";
  const estilosBotao = useEstilosBotao();
  return (
    <Pressable
      style={({ pressed }) => [
        estilosBotao.base,
        secundario && estilosBotao.secundario,
        perigo && estilosBotao.perigo,
        pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text
        style={[
          estilosBotao.texto,
          secundario && estilosBotao.textoSecundario,
          perigo && estilosBotao.textoPerigo,
        ]}
      >
        {titulo}
      </Text>
    </Pressable>
  );
}