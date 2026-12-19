import { Modal, Pressable, Text, View } from "react-native";
import { Botao } from "@/components/Botao";
import { useEstilosPopup } from "@/styles/components/popup";
import { fecharPopup, usePopupAtual } from "@/utils/popup";

export function PopupHost() {
  const estilos = useEstilosPopup();
  const popup = usePopupAtual();
  const ehConfirmacao = popup?.aoConfirmar !== undefined;

  return (
    <Modal
      visible={popup !== null}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => fecharPopup(false)}
    >
      <Pressable style={estilos.fundo} onPress={() => fecharPopup(false)}>
        <Pressable style={estilos.cartao} onPress={() => {}}>
          <Text style={estilos.titulo}>{popup?.titulo}</Text>
          {popup?.mensagem ? (
            <Text style={estilos.mensagem}>{popup.mensagem}</Text>
          ) : null}

          <View style={estilos.acoes}>
            {ehConfirmacao ? (
              <>
                <Botao
                  titulo={popup?.acao ?? "OK"}
                  variante={popup?.destrutivo ? "perigo" : "primario"}
                  onPress={() => fecharPopup(true)}
                />
                <Botao
                  titulo="Cancelar"
                  variante="secundario"
                  onPress={() => fecharPopup(false)}
                />
              </>
            ) : (
              <Botao titulo="OK" onPress={() => fecharPopup(false)} />
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
