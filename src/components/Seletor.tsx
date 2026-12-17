import { Pressable, Text, View } from "react-native";
import { useEstilosSeletor } from "@/styles/components/seletor";

type Opcao<T extends string> = {
  valor: T;
  rotulo: string;
};

type Props<T extends string> = {
  opcoes: Opcao<T>[];
  valor: T;
  onMudar: (valor: T) => void;
};

export function Seletor<T extends string>({ opcoes, valor, onMudar }: Props<T>) {
  const estilos = useEstilosSeletor();

  return (
    <View style={estilos.container}>
      {opcoes.map((opcao) => {
        const ativa = opcao.valor === valor;
        return (
          <Pressable
            key={opcao.valor}
            onPress={() => onMudar(opcao.valor)}
            style={[estilos.opcao, ativa && estilos.opcaoAtiva]}
            accessibilityRole="button"
            accessibilityState={{ selected: ativa }}
          >
            <Text style={[estilos.texto, ativa && estilos.textoAtivo]}>
              {opcao.rotulo}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}