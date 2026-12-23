import { useEffect, useState } from "react";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Botao } from "@/components/Botao";
import { ImagemExercicio } from "@/components/ImagemExercicio";
import { Seletor } from "@/components/Seletor";
import {
  atualizarTreino,
  buscarTreino,
  criarTreino,
} from "@/utils/armazenamento";
import { TIPOS, buscarPorId, buscarPorTipo, nomeDoGrupo } from "@/utils/exercicios";
import { normalizar } from "@/utils/texto";
import { Exercicio, TipoExercicio } from "@/types/exercicio";
import { ExercicioDoTreino, Treino } from "@/types/treino";
import { useEstilosMontar } from "@/styles/telas/montar";
import { useTema } from "@/styles/tema";
import { avisar } from "@/utils/popup";
import { useEspacoInferior } from "@/utils/espacoInferior";

const OPCOES_ABAS = TIPOS.map((t) => ({ valor: t.id, rotulo: t.rotulo }));

function prepararAba(tipo: TipoExercicio) {
  const doTipo = buscarPorTipo(tipo);
  // Os filtros seguem a ordem do JSON. A lista mostra primeiro os exercícios
  // com imagem cadastrada (funcionando ou não) e depois os sem imagem, de A a Z.
  const grupos = ["Todos", ...new Set(doTipo.map((e) => e.grupoPrincipal))];
  const exercicios = [...doTipo].sort((a, b) => {
    const aTemImagem = a.img.trim() !== "";
    const bTemImagem = b.img.trim() !== "";
    if (aTemImagem !== bTemImagem) return aTemImagem ? -1 : 1;
    return a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });
  });
  return { grupos, exercicios };
}

const ABAS: Record<TipoExercicio, ReturnType<typeof prepararAba>> = {
  academia: prepararAba("academia"),
  casa: prepararAba("casa"),
  cardio: prepararAba("cardio"),
};

function novoItem(exercicioId: string): ExercicioDoTreino {
  const exercicio = buscarPorId(exercicioId);
  if (exercicio?.emMinutos) return { exercicioId, series: 1, repeticoes: 20, carga: 0 };
  if (exercicio?.emSegundos) return { exercicioId, series: 3, repeticoes: 30, carga: 0 };
  return { exercicioId, series: 3, repeticoes: 12, carga: 0 };
}

export default function Montar() {
  const estilos = useEstilosMontar();
  const { cores } = useTema();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editando = id !== undefined;

  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [existentes, setExistentes] = useState<ExercicioDoTreino[]>([]);
  const [selecionados, setSelecionados] = useState<string[]>([]);
  const [aba, setAba] = useState<TipoExercicio>("academia");
  const [grupoAtivo, setGrupoAtivo] = useState("Todos");
  const [revisando, setRevisando] = useState(false);
  const [expandidos, setExpandidos] = useState<string[]>([]);
  const paddingBottom = useEspacoInferior();

  useEffect(() => {
    if (id === undefined) return;

    const carregar = async () => {
      const treino = await buscarTreino(id);
      if (treino === undefined) return;
      setNome(treino.nome);
      setExistentes(treino.exercicios);
      setSelecionados(treino.exercicios.map((e) => e.exercicioId));
    };
    carregar();
  }, [id]);

  const { grupos } = ABAS[aba];
  const termo = normalizar(busca.trim());

  // Na revisão, mostra tudo o que foi escolhido (todas as abas) na ordem da escolha.
  const base: Exercicio[] = revisando
    ? selecionados.flatMap((exercicioId) => {
        const exercicio = buscarPorId(exercicioId);
        return exercicio === undefined ? [] : [exercicio];
      })
    : ABAS[aba].exercicios.filter(
        (e) => grupoAtivo === "Todos" || e.grupoPrincipal === grupoAtivo
      );

  const exerciciosFiltrados =
    termo === ""
      ? base
      : base.filter((e) =>
          normalizar(`${e.nome} ${nomeDoGrupo(e.grupoPrincipal)}`).includes(termo)
        );

  function trocarAba(nova: TipoExercicio) {
    setAba(nova);
    setGrupoAtivo("Todos");
  }

  function alternarSelecao(exercicioId: string) {
    setSelecionados((atual) =>
      atual.includes(exercicioId)
        ? atual.filter((item) => item !== exercicioId)
        : [...atual, exercicioId]
    );
  }

  function alternarExpandido(exercicioId: string) {
    setExpandidos((atual) =>
      atual.includes(exercicioId)
        ? atual.filter((item) => item !== exercicioId)
        : [...atual, exercicioId]
    );
  }

  async function salvar() {
    const nomeLimpo = nome.trim();

    if (nomeLimpo === "") {
      avisar("Atenção", "Informe o nome da série.");
      return;
    }
    if (selecionados.length === 0) {
      avisar("Atenção", "Selecione pelo menos um exercício.");
      return;
    }

    const lista: ExercicioDoTreino[] = selecionados.map(
      (exercicioId) =>
        existentes.find((e) => e.exercicioId === exercicioId) ??
        novoItem(exercicioId)
    );

    if (id !== undefined) {
      await atualizarTreino(id, { nome: nomeLimpo, exercicios: lista });
    } else {
      const novo: Treino = {
        id: Date.now().toString(),
        nome: nomeLimpo,
        arquivado: false,
        criadoEm: new Date().toISOString(),
        exercicios: lista,
      };
      await criarTreino(novo);
    }

    router.back();
  }

  function renderizarExercicio({ item }: { item: Exercicio }) {
    const selecionado = selecionados.includes(item.id);
    const expandido = expandidos.includes(item.id);

    return (
      <View style={[estilos.cartao, selecionado && estilos.cartaoSelecionado, { paddingBottom }]}>
        <View style={estilos.cartaoTopo}>
          <Pressable
            style={estilos.areaSelecao}
            onPress={() => alternarSelecao(item.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: selecionado }}
            accessibilityLabel={item.nome}
          >
            <View style={[estilos.caixa, selecionado && estilos.caixaMarcada]}>
              {selecionado && <Text style={estilos.textoCaixa}>✓</Text>}
            </View>
            <View style={estilos.textos}>
              <Text style={estilos.nomeExercicio} numberOfLines={2}>
                {item.nome}
              </Text>
              <Text style={estilos.grupo}>{nomeDoGrupo(item.grupoPrincipal)}</Text>
            </View>
          </Pressable>

          <Pressable
            style={estilos.botaoExpandir}
            onPress={() => alternarExpandido(item.id)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={expandido ? "Recolher exercício" : "Expandir exercício"}
          >
            <Text style={estilos.textoExpandir}>{expandido ? "▲" : "▼"}</Text>
          </Pressable>
        </View>

        {expandido && (
          <>
            <ImagemExercicio uri={item.img} animar={false} />
            <Text style={estilos.descricao}>{item.descricao}</Text>
          </>
        )}
      </View>
    );
  }

  const textoVazio = revisando && termo === ""
    ? "Nenhum exercício selecionado."
    : termo !== ""
      ? `Nenhum exercício para "${busca.trim()}".`
      : "Nenhum exercício encontrado.";

  const total = selecionados.length;

  return (
    <View style={estilos.container}>
      <Stack.Screen options={{ title: editando ? "Editar série" : "Montar série" }} />

      <TextInput
        style={estilos.campo}
        value={nome}
        onChangeText={setNome}
        placeholderTextColor={cores.textoSecundario}
        placeholder="Nome da série (ex: Costas e bíceps)"
        maxLength={60}
      />

      <View style={estilos.buscaCaixa}>
        <Text style={estilos.lupa}>🔍</Text>
        <TextInput
          style={estilos.campoBusca}
          value={busca}
          onChangeText={setBusca}
          placeholderTextColor={cores.textoSecundario}
          placeholder="Buscar exercício"
          autoCorrect={false}
          returnKeyType="search"
        />
        {busca !== "" && (
          <Pressable
            onPress={() => setBusca("")}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Limpar busca"
            style={estilos.botaoLimpar}
          >
            <Text style={estilos.textoLimpar}>✕</Text>
          </Pressable>
        )}
      </View>

      {!revisando && (
        <>
          <Seletor opcoes={OPCOES_ABAS} valor={aba} onMudar={trocarAba} />

          {grupos.length > 2 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              style={estilos.filtros}
            >
              <View style={estilos.filtrosLinha}>
                {grupos.map((grupo) => {
                  const ativo = grupoAtivo === grupo;
                  return (
                    <Pressable
                      key={grupo}
                      onPress={() => setGrupoAtivo(grupo)}
                      style={[estilos.chip, ativo && estilos.chipAtivo]}
                    >
                      <Text style={[estilos.textoChip, ativo && estilos.textoChipAtivo]}>
                        {nomeDoGrupo(grupo)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          )}
        </>
      )}

      <FlatList
        style={estilos.lista}
        contentContainerStyle={estilos.listaConteudo}
        data={exerciciosFiltrados}
        extraData={[selecionados, expandidos, revisando, estilos]}
        keyExtractor={(e) => e.id}
        renderItem={renderizarExercicio}
        ListEmptyComponent={<Text style={estilos.vazio}>{textoVazio}</Text>}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={8}
        windowSize={5}
      />

      <View style={estilos.barra}>
        <Pressable
          onPress={() => setRevisando((atual) => !atual)}
          disabled={total === 0 && !revisando}
          accessibilityRole="button"
          style={[
            estilos.botaoSelecionados,
            revisando && estilos.botaoSelecionadosAtivo,
            total === 0 && !revisando && estilos.botaoSelecionadosDesativado,
          ]}
        >
          <Text
            style={[
              estilos.textoSelecionados,
              revisando && estilos.textoSelecionadosAtivo,
            ]}
          >
            {revisando
              ? "‹ Voltar à lista"
              : `${total} ${total === 1 ? "selecionado" : "selecionados"}`}
          </Text>
        </Pressable>

        <View style={estilos.barraSalvar}>
          <Botao
            titulo={editando ? "Salvar alterações" : "Salvar série"}
            onPress={salvar}
          />
        </View>
      </View>
    </View>
  );
}