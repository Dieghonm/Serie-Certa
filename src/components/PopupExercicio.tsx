import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { BannerAnuncio } from "@/components/BannerAnuncio";
import { Botao } from "@/components/Botao";
import { EditarExercicio } from "@/components/EditarExercicio";
import { ImagemExercicio } from "@/components/ImagemExercicio";
import { useEstilosPopupExercicio } from "@/styles/components/popupExercicio";
import { Exercicio } from "@/types/exercicio";
import { ExercicioDoTreino } from "@/types/treino";

export type ModoPopup = "ver" | "editar";

type Props = {
  modo: ModoPopup;
  exercicio: Exercicio;
  item: ExercicioDoTreino;
  editavel: boolean;
  posicao: number;
  total: number;
  onEditar: () => void;
  onVoltar: () => void;
  onSubir: () => void;
  onDescer: () => void;
  onSalvar: (alteracoes: Partial<ExercicioDoTreino>) => void;
  onFechar: () => void;
};

function Estatistica({ rotulo, valor }: { rotulo: string; valor: string }) {
  const estilos = useEstilosPopupExercicio();
  return (
    <View style={estilos.estatistica}>
      <Text style={estilos.valorEstatistica}>{valor}</Text>
      <Text style={estilos.rotuloEstatistica}>{rotulo}</Text>
    </View>
  );
}

type PropsVer = Pick<Props, "exercicio" | "item" | "editavel" | "onEditar">;

function ConteudoVer({ exercicio, item, editavel, onEditar }: PropsVer) {
  const estilos = useEstilosPopupExercicio();
  const carga = String(item.carga).replace(".", ",");
  const rotuloUnidade = exercicio.emMinutos
    ? "Minutos"
    : exercicio.emSegundos
      ? "Segundos"
      : "Repetições";

  return (
    <>
      <View style={estilos.estatisticas}>
        <Estatistica rotulo="Séries" valor={String(item.series)} />
        <Estatistica rotulo={rotuloUnidade} valor={String(item.repeticoes)} />
        {!exercicio.emMinutos && <Estatistica rotulo="Carga" valor={`${carga} kg`} />}
      </View>

      {item.comentario ? (
        <View style={estilos.comentario}>
          <Text style={estilos.rotuloComentario}>Comentário</Text>
          <Text style={estilos.textoComentario}>{item.comentario}</Text>
        </View>
      ) : null}

      {editavel && (
        <Botao titulo="✎  Editar exercício" variante="secundario" onPress={onEditar} />
      )}

      <BannerAnuncio />
    </>
  );
}

export function PopupExercicio(props: Props) {
  const estilos = useEstilosPopupExercicio();
  const { modo, exercicio, item, posicao, total } = props;
  const editando = modo === "editar";

  return (
    <Modal transparent animationType="slide" visible onRequestClose={props.onFechar}>
      <KeyboardAvoidingView
        style={estilos.fundo}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={props.onFechar} />

        <View style={estilos.folha}>
          <View style={estilos.alca} />
          <ScrollView
            contentContainerStyle={estilos.conteudo}
            keyboardShouldPersistTaps="handled"
          >
            <View style={estilos.cabecalho}>
              <Text style={estilos.nome} numberOfLines={2}>
                {exercicio.nome}
              </Text>
              <Pressable
                onPress={editando ? props.onVoltar : props.onFechar}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={editando ? "Voltar sem salvar" : "Fechar"}
                style={estilos.botaoFechar}
              >
                <Text style={estilos.textoBotaoFechar}>▲</Text>
              </Pressable>
            </View>

            <ImagemExercicio uri={exercicio.img} />
            <Text style={estilos.descricao}>{exercicio.descricao}</Text>

            {editando ? (
              <EditarExercicio
                key={item.exercicioId}
                item={item}
                emSegundos={exercicio.emSegundos ?? false}
                emMinutos={exercicio.emMinutos ?? false}
                posicao={posicao}
                total={total}
                onSubir={props.onSubir}
                onDescer={props.onDescer}
                onSalvar={props.onSalvar}
                onFechar={props.onVoltar}
              />
            ) : (
              <ConteudoVer
                exercicio={exercicio}
                item={item}
                editavel={props.editavel}
                onEditar={props.onEditar}
              />
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}