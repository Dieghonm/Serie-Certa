import { useState } from "react";
import { Modal, Pressable, Switch, Text, View } from "react-native";
import { reloadAppAsync } from "expo";
import { Botao } from "@/components/Botao";
import { estilosConfiguracoes as estilos } from "@/styles/components/configuracoes";
import { cores, temaRoxo } from "@/styles/tema";
import { salvarGenero, salvarTema, useGenero } from "@/utils/preferencias";

type PropsOpcao = {
  titulo: string;
  esquerda: string;
  direita: string;
  ligado: boolean;
  onMudar: (ligado: boolean) => void;
};

function Opcao({ titulo, esquerda, direita, ligado, onMudar }: PropsOpcao) {
  return (
    <View style={estilos.opcao}>
      <Text style={estilos.rotulo}>{titulo}</Text>
      <View style={estilos.linha}>
        <Text style={[estilos.lado, !ligado && estilos.ladoAtivo]}>{esquerda}</Text>
        <Switch
          value={ligado}
          onValueChange={onMudar}
          trackColor={{ false: cores.borda, true: cores.primaria }}
          thumbColor="#FFFFFF"
          accessibilityLabel={`${titulo}: ${ligado ? direita : esquerda}`}
        />
        <Text style={[estilos.lado, ligado && estilos.ladoAtivo]}>{direita}</Text>
      </View>
    </View>
  );
}

type Props = {
  visivel: boolean;
  onFechar: () => void;
};

export function Configuracoes({ visivel, onFechar }: Props) {
  const genero = useGenero();
  const [roxo, setRoxo] = useState(temaRoxo);

  function mudarTema(valor: boolean) {
    setRoxo(valor);
    salvarTema(valor ? "roxo" : "escuro");
    // Os estilos são criados na abertura, então o app recarrega.
    setTimeout(() => reloadAppAsync(), 300);
  }

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onFechar}
    >
      <Pressable style={estilos.fundo} onPress={onFechar}>
        <Pressable style={estilos.cartao} onPress={() => {}}>
          <Text style={estilos.titulo}>Configurações</Text>

          <Opcao
            titulo="Boneco"
            esquerda="Masculino"
            direita="Feminino"
            ligado={genero === "female"}
            onMudar={(v) => salvarGenero(v ? "female" : "male")}
          />
          <Opcao
            titulo="Cores"
            esquerda="Laranja"
            direita="Roxo"
            ligado={roxo}
            onMudar={mudarTema}
          />

          <Botao titulo="Fechar" variante="secundario" onPress={onFechar} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}