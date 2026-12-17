import AsyncStorage from "@react-native-async-storage/async-storage";
import { jest } from "@jest/globals";
import { router } from "expo-router";
import DetalheSerie from "@/app/serie/[id]";
import { criarTreino, listarConclusoes } from "@/utils/armazenamento";
import { Treino } from "@/types/treino";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";

jest.mock("expo-router", () => {
  const React = require("react");
  return {
    router: { back: jest.fn(), replace: jest.fn(), push: jest.fn() },
    Stack: { Screen: () => null },
    useLocalSearchParams: () => ({ id: "t1" }),
    useFocusEffect: (cb: () => void) => React.useEffect(cb, [cb]),
  };
});

const treino: Treino = {
  id: "t1",
  nome: "Treino de teste",
  arquivado: false,
  criadoEm: "2026-01-01T00:00:00.000Z",
  exercicios: [
    { exercicioId: "leg-press", series: 3, repeticoes: 12, carga: 0 },
    { exercicioId: "stiff", series: 3, repeticoes: 12, carga: 0 },
    { exercicioId: "afundo", series: 3, repeticoes: 12, carga: 0 },
  ],
};

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

async function marcarPrimeiro() {
  const botoes = screen.getAllByLabelText("Marcar exercício como concluído");
  await fireEvent.press(botoes[0]);
}

async function concluirTreinoDeTeste() {
  await criarTreino(treino);
  await render(<DetalheSerie />);
  await screen.findByText("Treino de teste");
  await marcarPrimeiro();
  await marcarPrimeiro();
  await fireEvent.press(screen.getByText(/Concluir treino/));
}

it("mostra 'Série não encontrada' para um id inexistente", async () => {
  await render(<DetalheSerie />);
  expect(await screen.findByText("Série não encontrada.")).toBeTruthy();
});

it("só permite concluir quando mais da metade dos exercícios está marcada", async () => {
  await criarTreino(treino);
  await render(<DetalheSerie />);
  await screen.findByText("Treino de teste");

  expect(screen.getByText("Sair sem concluir")).toBeTruthy();

  await marcarPrimeiro();
  expect(screen.getByText("Sair sem concluir")).toBeTruthy();
  expect(screen.queryByText(/Concluir treino/)).toBeNull();

  await marcarPrimeiro();
  expect(screen.getByText(/Concluir treino/)).toBeTruthy();
});

it("registra a conclusão e volta para o início", async () => {
  await concluirTreinoDeTeste();

  await waitFor(
    () => expect(jest.mocked(router.replace)).toHaveBeenCalledWith("/"),
    { timeout: 5000 }
  );

  const conclusoes = await listarConclusoes();
  expect(conclusoes).toHaveLength(1);
  expect(conclusoes[0].nome).toBe("Treino de teste");
});

it("mostra a celebração de subida de nível no primeiro treino", async () => {
  await concluirTreinoDeTeste();
  expect(await screen.findByText("Subiu de nível!")).toBeTruthy();
});

it("mostra o andamento da semana na celebração", async () => {
  await concluirTreinoDeTeste();
  expect(await screen.findByText("1 de 3 esta semana")).toBeTruthy();
});

it("'Sair sem concluir' volta ao início sem registrar nada", async () => {
  await criarTreino(treino);
  await render(<DetalheSerie />);
  await screen.findByText("Treino de teste");

  await fireEvent.press(screen.getByText("Sair sem concluir"));

  expect(await listarConclusoes()).toHaveLength(0);
  expect(jest.mocked(router.replace)).toHaveBeenCalledWith("/");
});

it("mostra o progresso conforme os exercícios são marcados", async () => {
  await criarTreino(treino);
  await render(<DetalheSerie />);
  await screen.findByText("Treino de teste");

  expect(screen.getByText("Progresso do treino")).toBeTruthy();

  await marcarPrimeiro();
  expect(screen.getByText("1")).toBeTruthy();
});