import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Slug } from "react-native-body-highlighter";
import { criarSeriesIniciais } from "@/data/seriesIniciais";
import { Conclusao, Nota, Treino } from "@/types/treino";
import { chaveHoje } from "@/utils/datas";

const CHAVE = "serie-certa:treinos";
const CHAVE_INICIAIS = "serie-certa:series-iniciais";
const CHAVE_CONCLUSOES = "serie-certa:conclusoes";
const CHAVE_NOTAS = "serie-certa:notas";

export async function listarTreinos(): Promise<Treino[]> {
  const texto = await AsyncStorage.getItem(CHAVE);
  return texto === null ? [] : (JSON.parse(texto) as Treino[]);
}

async function salvarTreinos(treinos: Treino[]): Promise<void> {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(treinos));
}

export async function prepararSeriesIniciais(): Promise<void> {
  if ((await AsyncStorage.getItem(CHAVE_INICIAIS)) !== null) return;

  const treinos = await listarTreinos();
  const ids = new Set(treinos.map((t) => t.id));
  const novas = criarSeriesIniciais().filter((t) => !ids.has(t.id));

  await salvarTreinos([...treinos, ...novas]);
  await AsyncStorage.setItem(CHAVE_INICIAIS, "1");
}

export async function buscarTreino(id: string): Promise<Treino | undefined> {
  const treinos = await listarTreinos();
  return treinos.find((t) => t.id === id);
}

export async function criarTreino(treino: Treino): Promise<void> {
  const treinos = await listarTreinos();
  await salvarTreinos([...treinos, treino]);
}

export async function atualizarTreino(
  id: string,
  alteracoes: Partial<Treino>,
): Promise<void> {
  const treinos = await listarTreinos();
  await salvarTreinos(
    treinos.map((t) => (t.id === id ? { ...t, ...alteracoes } : t)),
  );
}

export async function excluirTreino(id: string): Promise<void> {
  const treinos = await listarTreinos();
  await salvarTreinos(treinos.filter((t) => t.id !== id));
}

export async function listarConclusoes(): Promise<Conclusao[]> {
  const texto = await AsyncStorage.getItem(CHAVE_CONCLUSOES);
  return texto === null ? [] : (JSON.parse(texto) as Conclusao[]);
}

export async function registrarConclusao(
  nome: string,
  musculos: Slug[] = [],
): Promise<void> {
  const conclusoes = await listarConclusoes();
  const agora = Date.now();
  const nova: Conclusao = {
    id: agora.toString(),
    data: chaveHoje(),
    nome,
    musculos,
    momento: agora,
  };
  await AsyncStorage.setItem(
    CHAVE_CONCLUSOES,
    JSON.stringify([...conclusoes, nova]),
  );
}

export async function listarNotas(): Promise<Nota[]> {
  const texto = await AsyncStorage.getItem(CHAVE_NOTAS);
  return texto === null ? [] : (JSON.parse(texto) as Nota[]);
}

export async function registrarNota(data: string, texto: string): Promise<void> {
  const notas = await listarNotas();
  const nova: Nota = { id: Date.now().toString(), data, texto };
  await AsyncStorage.setItem(CHAVE_NOTAS, JSON.stringify([...notas, nova]));
}

export async function excluirNota(id: string): Promise<void> {
  const notas = await listarNotas();
  await AsyncStorage.setItem(
    CHAVE_NOTAS,
    JSON.stringify(notas.filter((n) => n.id !== id)),
  );
}