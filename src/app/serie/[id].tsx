import { useCallback, useEffect, useState } from "react";
import { Stack, router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Alert, ScrollView, Text, View } from "react-native";
import { AcoesTreino } from "@/components/AcoesTreino";
import { Botao } from "@/components/Botao";
import { CartaoExercicio } from "@/components/CartaoExercicio";
import { Celebracao } from "@/components/Celebracao";
import { Cronometro } from "@/components/cronometro";
import { EditarExercicio } from "@/components/EditarExercicio";
import type { Conquista } from "@/gamificacao/conquistas";
import { confeteDoNivel } from "@/gamificacao/confetes";
import { frasesDisponiveis } from "@/gamificacao/frases";
import { concluirTreinoComXp } from "@/gamificacao/progresso";
import type { Recompensa } from "@/gamificacao/recompensas";
import {
  atualizarTreino,
  buscarTreino,
  excluirTreino,
} from "@/utils/armazenamento";
import { buscarPorId } from "@/utils/exercicios";
import { useEstilosSerie } from "@/styles/telas/serie";
import { DESCANSO_PADRAO, ExercicioDoTreino, Treino } from "@/types/treino";

const DURACAO_CELEBRACAO = 2000;
const DURACAO_SUBIDA_NIVEL = 3200;
const DURACAO_COM_PREMIOS = 4500;

type SubidaDeNivel = {
  anterior: number;
  novo: number;
};

function confirmar(
  titulo: string,
  mensagem: string,
  acao: string,
  aoConfirmar: () => void,
  destrutivo = false
) {
  Alert.alert(titulo, mensagem, [
    { text: "Cancelar", style: "cancel" },
    {
      text: acao,
      style: destrutivo ? "destructive" : "default",
      onPress: aoConfirmar,
    },
  ]);
}

export default function DetalheSerie() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [treino, setTreino] = useState<Treino | undefined>(undefined);
  const [carregando, setCarregando] = useState(true);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [concluidos, setConcluidos] = useState<string[]>([]);
  const [celebracao, setCelebracao] = useState<string | null>(null);
  const [subida, setSubida] = useState<SubidaDeNivel | null>(null);
  const [premios, setPremios] = useState<Recompensa[]>([]);
  const [conquistas, setConquistas] = useState<Conquista[]>([]);
  const [coresConfete, setCoresConfete] = useState<string[]>([]);
  const estilosSerie = useEstilosSerie();
  const [textoXp, setTextoXp] = useState("");
  const [textoSemana, setTextoSemana] = useState("");

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        setTreino(await buscarTreino(id));
        setCarregando(false);
      }
      carregar();
    }, [id])
  );

  useEffect(() => {
    if (celebracao === null) return;
    const temExtras = premios.length > 0 || conquistas.length > 0;
    const duracao = temExtras
      ? DURACAO_COM_PREMIOS
      : subida === null
        ? DURACAO_CELEBRACAO
        : DURACAO_SUBIDA_NIVEL;
    const temporizador = setTimeout(() => router.replace("/"), duracao);
    return () => clearTimeout(temporizador);
  }, [celebracao, subida, premios, conquistas]);

  async function atualizar(alteracoes: Partial<Treino>) {
    if (treino === undefined) return;
    setTreino({ ...treino, ...alteracoes });
    await atualizarTreino(treino.id, alteracoes);
  }

  async function alternarArquivamento() {
    if (treino === undefined) return;
    await atualizar({ arquivado: !treino.arquivado });
    router.back();
  }

  async function excluir() {
    await excluirTreino(id);
    router.back();
  }

  async function concluir() {
    if (treino === undefined || celebracao !== null) return;
    const {
      ganho,
      antes,
      depois,
      subiuDeNivel,
      premios: novosPremios,
      conquistas: novasConquistas,
      mensagemSemana,
    } = await concluirTreinoComXp(treino.nome, concluidos);
    const frases = frasesDisponiveis(depois.nivel);
    setTextoXp(
      ganho.jaTreinouHoje ? "XP do dia já contabilizado" : `+${ganho.total} XP`
    );
    setTextoSemana(mensagemSemana ?? "");
    setPremios(novosPremios);
    setConquistas(novasConquistas);
    setCoresConfete(confeteDoNivel(depois.nivel).cores);
    setSubida(
      subiuDeNivel ? { anterior: antes.nivel, novo: depois.nivel } : null
    );
    setCelebracao(
      subiuDeNivel
        ? "Subiu de nível!"
        : frases[Math.floor(Math.random() * frases.length)]
    );
  }

  function alternarConcluido(exercicioId: string) {
    setConcluidos((atual) =>
      atual.includes(exercicioId)
        ? atual.filter((item) => item !== exercicioId)
        : [...atual, exercicioId]
    );
  }

  function salvarExercicio(
    exercicioId: string,
    alteracoes: Partial<ExercicioDoTreino>
  ) {
    if (treino === undefined) return;
    atualizar({
      exercicios: treino.exercicios.map((e) =>
        e.exercicioId === exercicioId ? { ...e, ...alteracoes } : e
      ),
    });
    setEditandoId(null);
  }

  function mover(indice: number, delta: -1 | 1) {
    if (treino === undefined) return;
    const destino = indice + delta;
    if (destino < 0 || destino >= treino.exercicios.length) return;

    const novos = [...treino.exercicios];
    [novos[indice], novos[destino]] = [novos[destino], novos[indice]];
    atualizar({ exercicios: novos });
  }

  if (treino === undefined) {
    return (
      <View style={estilosSerie.container}>
        <Text style={estilosSerie.mensagem}>
          {carregando ? "Carregando..." : "Série não encontrada."}
        </Text>
      </View>
    );
  }

  const { nome, arquivado, exercicios, descanso } = treino;
  const feitos = exercicios.filter((e) => concluidos.includes(e.exercicioId)).length;
  const podeConcluir = feitos > exercicios.length / 2;
  const indiceEditando = exercicios.findIndex((e) => e.exercicioId === editandoId);
  const itemEditando = exercicios.find((e) => e.exercicioId === editandoId);

  const exercicioEditando =
    itemEditando === undefined ? undefined : buscarPorId(itemEditando.exercicioId);

  return (
    <View style={estilosSerie.container}>
      <Stack.Screen
        options={{
          headerShown: celebracao === null,
          headerRight: arquivado
            ? undefined
            : () => (
                <Cronometro
                  duracao={descanso ?? DESCANSO_PADRAO}
                  onMudarDuracao={(segundos) => atualizar({ descanso: segundos })}
                />
              ),
        }}
      />

      <Text style={estilosSerie.titulo}>{nome}</Text>
      <Text style={estilosSerie.subtitulo}>{exercicios.length} exercícios</Text>

      <ScrollView contentContainerStyle={estilosSerie.lista}>
        {exercicios.map((item, indice) => {
          const exercicio = buscarPorId(item.exercicioId);
          if (exercicio === undefined) return null;

          return (
            <CartaoExercicio
              key={item.exercicioId}
              numero={indice + 1}
              exercicio={exercicio}
              item={item}
              editavel={!arquivado}
              concluido={concluidos.includes(item.exercicioId)}
              onEditar={() => setEditandoId(item.exercicioId)}
              onAlternarConcluido={() => alternarConcluido(item.exercicioId)}
            />
          );
        })}

        {arquivado ? (
          <>
            <Botao
              titulo="Desarquivar"
              onPress={() =>
                confirmar(
                  "Desarquivar série",
                  "Quer mesmo desarquivar esta série?",
                  "Desarquivar",
                  alternarArquivamento
                )
              }
            />
            <Botao
              titulo="Excluir definitivamente"
              variante="perigo"
              onPress={() =>
                confirmar(
                  "Excluir série",
                  "Isso apaga a série para sempre. Continuar?",
                  "Excluir",
                  excluir,
                  true
                )
              }
            />
          </>
        ) : (
          <AcoesTreino
            feitos={feitos}
            total={exercicios.length}
            podeConcluir={podeConcluir}
            onConcluir={concluir}
            onSair={() => router.replace("/")}
            onEditar={() => router.push({ pathname: "/montar", params: { id } })}
            onArquivar={() =>
              confirmar(
                "Arquivar série",
                "Quer mesmo arquivar esta série?",
                "Arquivar",
                alternarArquivamento
              )
            }
          />
        )}
      </ScrollView>

      {itemEditando !== undefined && (
        <EditarExercicio
          key={itemEditando.exercicioId}
          nome={exercicioEditando?.nome ?? ""}
          emSegundos={exercicioEditando?.emSegundos ?? false}
          emMinutos={exercicioEditando?.emMinutos ?? false}
          item={itemEditando}
          posicao={indiceEditando + 1}
          total={exercicios.length}
          onSubir={() => mover(indiceEditando, -1)}
          onDescer={() => mover(indiceEditando, 1)}
          onSalvar={(alteracoes) =>
            salvarExercicio(itemEditando.exercicioId, alteracoes)
          }
          onFechar={() => setEditandoId(null)}
        />
      )}

      {celebracao !== null && (
        <Celebracao
          frase={celebracao}
          subtitulo={textoXp === "" ? nome : `${nome} · ${textoXp}`}
          linhaSemana={textoSemana === "" ? undefined : textoSemana}
          nivel={subida?.novo}
          nivelAnterior={subida?.anterior}
          premios={premios}
          conquistas={conquistas}
          coresConfete={coresConfete}
        />
      )}
    </View>
  );
}