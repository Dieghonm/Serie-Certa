import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Botao } from "@/components/Botao";
import {
  excluirNota,
  listarConclusoes,
  listarNotas,
  registrarNota,
} from "@/utils/armazenamento";
import { MESES, chaveDia, chaveHoje, formatarDia } from "@/utils/datas";
import { Conclusao, Nota } from "@/types/treino";
import { useEstilosCalendario } from "@/styles/telas/calendario";
import { useTema } from "@/styles/tema";
import { confirmar } from "@/utils/popup";
import { useEspacoInferior } from "@/utils/espacoInferior";

const SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];

type Registro = {
  tipo: "treino" | "nota";
  id: string;
  data: string;
  texto: string;
};

// Data mais recente primeiro. No mesmo dia, o que foi criado por último vem antes.
function maisRecentesPrimeiro(a: Registro, b: Registro): number {
  if (a.data !== b.data) return a.data < b.data ? 1 : -1;
  return (Number(b.id) || 0) - (Number(a.id) || 0);
}

export default function Historico() {
  const estilos = useEstilosCalendario();
  const { cores } = useTema();
  const [mes, setMes] = useState(() => {
    const hoje = new Date();
    return new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  });
  const [conclusoes, setConclusoes] = useState<Conclusao[]>([]);
  const [notas, setNotas] = useState<Nota[]>([]);
  const [diaAberto, setDiaAberto] = useState<string | null>(null);
  const [rascunho, setRascunho] = useState("");
  const paddingBottom = useEspacoInferior();
  

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        setConclusoes(await listarConclusoes());
        setNotas(await listarNotas());
      }
      carregar();
    }, [])
  );

  const ano = mes.getFullYear();
  const numeroMes = mes.getMonth();
  const diasNoMes = new Date(ano, numeroMes + 1, 0).getDate();

  const celulas: (number | null)[] = [
    ...Array<number | null>(mes.getDay()).fill(null),
    ...Array.from({ length: diasNoMes }, (_, i) => i + 1),
  ];
  while (celulas.length % 7 !== 0) celulas.push(null);

  const diasComTreino = new Set(conclusoes.map((c) => c.data));
  const diasComNota = new Set(notas.map((n) => n.data));
  const hoje = chaveHoje();

  const registros: Registro[] = [
    ...conclusoes.map((c) => ({
      tipo: "treino" as const,
      id: c.id,
      data: c.data,
      texto: c.nome,
    })),
    ...notas.map((n) => ({
      tipo: "nota" as const,
      id: n.id,
      data: n.data,
      texto: n.texto,
    })),
  ].sort(maisRecentesPrimeiro);

  const treinosDoDia =
    diaAberto === null ? [] : conclusoes.filter((c) => c.data === diaAberto);
  const notasDoDia =
    diaAberto === null ? [] : notas.filter((n) => n.data === diaAberto);

  function mudarMes(delta: number) {
    setMes(new Date(ano, numeroMes + delta, 1));
  }

  function abrirDia(chave: string) {
    setRascunho("");
    setDiaAberto(chave);
  }

  async function salvarNota() {
    const texto = rascunho.trim();
    if (diaAberto === null || texto === "") return;
    await registrarNota(diaAberto, texto);
    setNotas(await listarNotas());
    setRascunho("");
  }

  function apagarNota(id: string) {
    confirmar(
      "Apagar mensagem",
      "Quer mesmo apagar esta mensagem?",
      "Apagar",
      async () => {
        await excluirNota(id);
        setNotas(await listarNotas());
      },
      true
    );
  }

  return (
    <View style={[estilos.container, { paddingBottom }]}>
      <View style={estilos.cabecalho}>
        <Pressable style={estilos.botaoMes} onPress={() => mudarMes(-1)}>
          <Text style={estilos.textoBotaoMes}>‹</Text>
        </Pressable>
        <Text style={estilos.tituloMes}>
          {MESES[numeroMes]} {ano}
        </Text>
        <Pressable style={estilos.botaoMes} onPress={() => mudarMes(1)}>
          <Text style={estilos.textoBotaoMes}>›</Text>
        </Pressable>
      </View>

      <View style={estilos.linhaSemana}>
        {SEMANA.map((letra, i) => (
          <Text key={i} style={estilos.diaSemana}>
            {letra}
          </Text>
        ))}
      </View>

      <View style={estilos.grade}>
        {celulas.map((dia, i) => {
          if (dia === null) {
            return <View key={i} style={estilos.celula} />;
          }

          const chave = chaveDia(ano, numeroMes, dia);
          const temTreino = diasComTreino.has(chave);
          const temNota = diasComNota.has(chave);

          return (
            <Pressable
              key={i}
              style={estilos.celula}
              onPress={() => abrirDia(chave)}
              accessibilityRole="button"
            >
              <View
                style={[
                  estilos.dia,
                  chave === hoje && estilos.diaHoje,
                  temNota && estilos.diaNota,
                  temTreino && estilos.diaConcluido,
                ]}
              >
                <Text style={estilos.numeroDia}>{dia}</Text>
                {(temTreino || temNota) && (
                  <View style={estilos.marcas}>
                    {temTreino && <View style={estilos.marca} />}
                    {temNota && <View style={estilos.marcaNota} />}
                  </View>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>

      <Text style={estilos.tituloLista}>Registros</Text>

      <FlatList
        style={estilos.areaLista}
        contentContainerStyle={estilos.lista}
        data={registros}
        extraData={estilos}
        keyExtractor={(r) => `${r.tipo}-${r.id}`}
        renderItem={({ item }) => (
          <View style={[estilos.itemLista, item.tipo === "nota" && estilos.itemNota]}>
            {item.tipo === "nota" && <Text style={estilos.rotuloNota}>Mensagem</Text>}
            <Text style={estilos.dataItem}>{formatarDia(item.data)}</Text>
            <Text style={item.tipo === "nota" ? estilos.textoItemNota : estilos.nomeItem}>
              {item.texto}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={estilos.vazio}>Nenhum treino concluído ainda.</Text>
        }
      />

      <Botao
        titulo="Séries arquivadas"
        variante="secundario"
        onPress={() => router.push("/arquivadas")}
      />

      <Modal
        visible={diaAberto !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setDiaAberto(null)}
      >
        <KeyboardAvoidingView
          style={estilos.fundoModal}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Pressable style={estilos.fundoToque} onPress={() => setDiaAberto(null)} />
          <View style={estilos.cartaoModal}>
            <Text style={estilos.dataModal}>
              {diaAberto === null ? "" : formatarDia(diaAberto)}
            </Text>

            <ScrollView
              style={estilos.listaDia}
              contentContainerStyle={estilos.registrosDia}
              keyboardShouldPersistTaps="handled"
            >
              {treinosDoDia.length === 0 && notasDoDia.length === 0 && (
                <Text style={estilos.semRegistroDia}>Nenhum registro neste dia.</Text>
              )}

              {treinosDoDia.map((c) => (
                <View key={c.id} style={estilos.linhaModal}>
                  <View style={[estilos.pontoModal, estilos.pontoTreino]} />
                  <Text style={estilos.nomeModal}>{c.nome}</Text>
                </View>
              ))}

              {notasDoDia.map((n) => (
                <View key={n.id} style={estilos.linhaModal}>
                  <View style={[estilos.pontoModal, estilos.pontoNota]} />
                  <Text style={estilos.textoNotaModal}>{n.texto}</Text>
                  <Pressable
                    style={estilos.botaoExcluirNota}
                    onPress={() => apagarNota(n.id)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel="Apagar mensagem"
                  >
                    <Text style={estilos.textoExcluirNota}>✕</Text>
                  </Pressable>
                </View>
              ))}
            </ScrollView>

            <TextInput
              style={estilos.campoNota}
              value={rascunho}
              onChangeText={setRascunho}
              placeholder="Escreva uma mensagem para este dia"
              placeholderTextColor={cores.textoSecundario}
              multiline
              maxLength={300}
            />
            <Botao titulo="Salvar mensagem" onPress={salvarNota} />
            <Botao
              titulo="Fechar"
              variante="secundario"
              onPress={() => setDiaAberto(null)}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}