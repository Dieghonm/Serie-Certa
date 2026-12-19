import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { Modal, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { Botao } from "@/components/Botao";
import { CartaoTreino } from "@/components/cartaoTreino";
import { criarTreino, listarTreinos } from "@/utils/armazenamento";
import { gerarCodigo, lerCodigo } from "@/utils/codigoSerie";
import { codigoDoExercicio, idDoCodigo } from "@/utils/exercicios";
import { Treino } from "@/types/treino";
import { useEstilosCompartilhar } from "@/styles/telas/compartilhar";
import { useTema } from "@/styles/tema";
import { avisar } from "@/utils/popup"

type CodigoAberto = { nome: string; codigo: string };

export default function Compartilhar() {
  const estilos = useEstilosCompartilhar();
  const { cores } = useTema();
  const [treinos, setTreinos] = useState<Treino[]>([]);
  const [aberto, setAberto] = useState<CodigoAberto | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [texto, setTexto] = useState("");

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const todos = await listarTreinos();
        setTreinos(todos.filter((t) => !t.arquivado));
      }
      carregar();
    }, [])
  );

  function abrirCodigo(treino: Treino) {
    const codigo = gerarCodigo(treino, codigoDoExercicio);
    if (codigo === null) {
      avisar("Não foi possível", "Os exercícios desta série ainda não têm número para o código.");
      return;
    }
    setCopiado(false);
    setAberto({ nome: treino.nome, codigo });
  }

  async function copiar() {
    if (aberto === null) return;
    await Clipboard.setStringAsync(aberto.codigo);
    setCopiado(true);
  }

  async function colar() {
    setTexto(await Clipboard.getStringAsync());
  }

  async function salvar() {
    const resultado = lerCodigo(texto, idDoCodigo);
    if (!resultado.ok) {
      avisar("Código inválido", resultado.erro);
      return;
    }

    const nova: Treino = {
      id: Date.now().toString(),
      nome: resultado.nome,
      arquivado: false,
      criadoEm: new Date().toISOString(),
      exercicios: resultado.exercicios,
    };
    await criarTreino(nova);
    setTreinos((atual) => [...atual, nova]);
    setTexto("");

    const aviso =
      resultado.ignorados > 0
        ? `\n\n${resultado.ignorados} exercício(s) não existem nesta versão do app e ficaram de fora.`
        : "";
    avisar("Série salva", `"${resultado.nome}" foi adicionada às suas séries.${aviso}`);
  }

  return (
    <ScrollView
      style={estilos.area}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={estilos.rotulo}>Suas séries</Text>
      <Text style={estilos.dica}>
        Toque na seta para ver o código da série e enviar para outra pessoa.
      </Text>

      {treinos.length === 0 ? (
        <Text style={estilos.vazio}>Você ainda não tem séries ativas.</Text>
      ) : (
        <View style={estilos.lista}>
          {treinos.map((treino) => (
            <CartaoTreino key={treino.id} treino={treino} onPress={() => abrirCodigo(treino)} />
          ))}
        </View>
      )}

      <View style={estilos.divisor} />

      <Text style={estilos.rotulo}>Importar série</Text>
      <TextInput
        style={estilos.campoCodigo}
        value={texto}
        onChangeText={setTexto}
        placeholder="Cole o código aqui"
        placeholderTextColor={cores.textoSecundario}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        textAlignVertical="top"
      />
      <Pressable onPress={colar} hitSlop={8} accessibilityRole="button" style={estilos.linkColar}>
        <Text style={estilos.textoLinkColar}>Colar da área de transferência</Text>
      </Pressable>
      <Botao titulo="Salvar série" onPress={salvar} />

      <Modal
        visible={aberto !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setAberto(null)}
      >
        <Pressable style={estilos.fundoModal} onPress={() => setAberto(null)}>
          <Pressable style={estilos.cartaoModal} onPress={() => {}}>
            <Text style={estilos.tituloModal}>{aberto?.nome}</Text>
            <Text style={estilos.dica}>
              Copie o código e envie. Quem receber cola na tela Compartilhar, no campo Importar série.
            </Text>
            <View style={estilos.caixaCodigo}>
              <Text style={estilos.textoCodigo} selectable>
                {aberto?.codigo}
              </Text>
            </View>
            <Botao titulo={copiado ? "Copiado ✓" : "Copiar código"} onPress={copiar} />
            <Botao titulo="Fechar" variante="secundario" onPress={() => setAberto(null)} />
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}