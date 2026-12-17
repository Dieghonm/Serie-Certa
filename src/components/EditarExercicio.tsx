import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Botao } from "@/components/Botao";
import { Contador } from "@/components/contador";
import { useEstilosEditarExercicio } from "@/styles/components/editarExercicio";
import { ExercicioDoTreino } from "@/types/treino";
import { useTema } from "@/styles/tema";

type Props = {
  nome: string;
  item: ExercicioDoTreino;
  emSegundos: boolean;
  emMinutos?: boolean;
  posicao: number;
  total: number;
  onSubir: () => void;
  onDescer: () => void;
  onSalvar: (alteracoes: Partial<ExercicioDoTreino>) => void;
  onFechar: () => void;
};

type PropsBotaoOrdem = {
  simbolo: string;
  rotulo: string;
  desativado: boolean;
  onPress: () => void;
};

function BotaoOrdem({ simbolo, rotulo, desativado, onPress }: PropsBotaoOrdem) {
  const estilos = useEstilosEditarExercicio();

  return (
    <Pressable
      onPress={onPress}
      disabled={desativado}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      style={[estilos.botaoOrdem, desativado && estilos.botaoOrdemDesativado]}
    >
      <Text style={estilos.textoBotaoOrdem}>{simbolo}</Text>
    </Pressable>
  );
}

export function EditarExercicio({
  nome,
  item,
  emSegundos,
  emMinutos = false,
  posicao,
  total,
  onSubir,
  onDescer,
  onSalvar,
  onFechar,
}: Props) {
  const estilos = useEstilosEditarExercicio();
  const { cores } = useTema();
  const cargaOriginal = String(item.carga).replace(".", ",");

  const [series, setSeries] = useState(item.series);
  const [repeticoes, setRepeticoes] = useState(item.repeticoes);
  const [carga, setCarga] = useState(cargaOriginal);
  const [comentario, setComentario] = useState(item.comentario ?? "");

  const passo = emSegundos ? 5 : 1;
  const rotuloUnidade = emMinutos ? "Minutos" : emSegundos ? "Segundos" : "Repetições";

  function salvar() {
    const texto = carga.trim();
    const numero = Number(texto.replace(",", "."));
    const valida = texto !== "" && Number.isFinite(numero) && numero >= 0;

    onSalvar({
      series,
      repeticoes,
      carga: valida ? numero : item.carga,
      comentario: comentario.trim(),
    });
  }

  return (
    <Modal transparent animationType="slide" visible onRequestClose={onFechar}>
      <KeyboardAvoidingView
        style={estilos.fundo}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onFechar} />

        <View style={estilos.folha}>
          <View style={estilos.alca} />
          <ScrollView
            contentContainerStyle={estilos.conteudo}
            keyboardShouldPersistTaps="handled"
          >
            <View style={estilos.cabecalho}>
              <Text style={estilos.titulo}>Editar exercício</Text>
              <Text style={estilos.nome}>{nome}</Text>
            </View>

            <View style={estilos.linha}>
              <View style={estilos.linhaCampo}>
                <Text style={estilos.rotulo}>Posição</Text>
                <View style={estilos.controlesOrdem}>
                  <BotaoOrdem
                    simbolo="▲"
                    rotulo="Mover para cima"
                    desativado={posicao === 1}
                    onPress={onSubir}
                  />
                  <Text style={estilos.valorOrdem}>
                    {posicao}/{total}
                  </Text>
                  <BotaoOrdem
                    simbolo="▼"
                    rotulo="Mover para baixo"
                    desativado={posicao === total}
                    onPress={onDescer}
                  />
                </View>
              </View>
            </View>

            <View style={estilos.linha}>
              <Contador
                rotulo="Séries"
                valor={series}
                onMenos={() => setSeries((v) => Math.max(1, v - 1))}
                onMais={() => setSeries((v) => v + 1)}
              />
            </View>

            <View style={estilos.linha}>
              <Contador
                rotulo={rotuloUnidade}
                valor={repeticoes}
                onMenos={() => setRepeticoes((v) => Math.max(1, v - passo))}
                onMais={() => setRepeticoes((v) => v + passo)}
              />
            </View>

            {!emMinutos && (
              <View style={estilos.linha}>
                <View style={estilos.linhaCampo}>
                  <Text style={estilos.rotulo}>Carga</Text>
                  <View style={estilos.campoCarga}>
                    <TextInput
                      style={estilos.entradaCarga}
                      value={carga}
                      onChangeText={setCarga}
                      onFocus={() => setCarga("")}
                      placeholder={cargaOriginal}
                      placeholderTextColor={cores.textoSecundario}
                      keyboardType="decimal-pad"
                    />
                    <Text style={estilos.unidade}>kg</Text>
                  </View>
                </View>
              </View>
            )}

            <View style={estilos.blocoComentario}>
              <Text style={estilos.rotulo}>Comentário</Text>
              <TextInput
                style={estilos.entradaComentario}
                value={comentario}
                onChangeText={setComentario}
                placeholder="Ex: subir a carga na próxima semana"
                placeholderTextColor={cores.textoSecundario}
                multiline
                maxLength={200}
              />
            </View>

            <View style={estilos.acoes}>
              <Botao titulo="Salvar" onPress={salvar} />
              <Botao titulo="Cancelar" variante="secundario" onPress={onFechar} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}