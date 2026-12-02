import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { jest } from "@jest/globals";
import { router } from "expo-router";
import Inicio from "@/app/index";
import Historico from "@/app/historico";
import { MESES, chaveHoje, formatarDia } from "@/utils/datas";
import { criarTreino, registrarConclusao } from "@/utils/armazenamento";


jest.mock("expo-router", () => {
  const React = require("react");
  return {
    router: { back: jest.fn(), replace: jest.fn(), push: jest.fn() },
    Stack: { Screen: () => null },
    useFocusEffect: (cb: () => void) => React.useEffect(cb, [cb]),
  };
});

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe("Início", () => {
  it("cria e mostra as três séries iniciais na primeira abertura", async () => {
    await render(<Inicio />);
    expect(await screen.findByText("Pernas")).toBeTruthy();
    expect(screen.getByText("Costas e bíceps")).toBeTruthy();
    expect(screen.getByText("Peito e tríceps")).toBeTruthy();
  });

  it("navega para montar e para o histórico", async () => {
    await render(<Inicio />);
    await screen.findByText("Pernas");

    await fireEvent.press(screen.getByText("Montar série"));
    expect(jest.mocked(router.push)).toHaveBeenCalledWith("/montar");

    await fireEvent.press(screen.getByText("Histórico"));
    expect(jest.mocked(router.push)).toHaveBeenCalledWith("/historico");
  });

  it("não mostra séries arquivadas", async () => {
    await criarTreino({
      id: "arq", nome: "Arquivada", arquivado: true,
      criadoEm: "2026-01-01T00:00:00.000Z", exercicios: [],
    });
    await render(<Inicio />);
    await screen.findByText("Pernas");
    expect(screen.queryByText("Arquivada")).toBeNull();
  });
});

describe("Histórico", () => {
  it("mostra o calendário do mês atual", async () => {
    await render(<Historico />);
    const hoje = new Date();
    expect(
      await screen.findByText(`${MESES[hoje.getMonth()]} ${hoje.getFullYear()}`)
    ).toBeTruthy();
  });

  it("mostra a mensagem de vazio sem treinos concluídos", async () => {
    await render(<Historico />);
    expect(await screen.findByText("Nenhum treino concluído ainda.")).toBeTruthy();
  });

  it("lista os treinos concluídos", async () => {
    await registrarConclusao("Pernas");
    await render(<Historico />);
    expect(await screen.findByText("Pernas")).toBeTruthy();
    expect(screen.getByText(formatarDia(chaveHoje()))).toBeTruthy();
  });

  it("tem o botão para ver as séries arquivadas", async () => {
    await render(<Historico />);
    expect(await screen.findByText("Séries arquivadas")).toBeTruthy();
  });
});