import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { jest } from "@jest/globals";
import Calendario from "@/app/calendario";
import { registrarConclusao } from "@/utils/armazenamento";
import { MESES, chaveHoje, formatarDia } from "@/utils/datas";

jest.mock("expo-router", () => {
  const React = require("react");
  return {
    useFocusEffect: (cb: () => void) => React.useEffect(cb, [cb]),
  };
});

beforeEach(async () => {
  await AsyncStorage.clear();
});

it("mostra o mês atual no título", async () => {
  await render(<Calendario />);
  const hoje = new Date();
  expect(
    screen.getByText(`${MESES[hoje.getMonth()]} ${hoje.getFullYear()}`)
  ).toBeTruthy();
});

it("mostra a mensagem de vazio quando não há treinos", async () => {
  await render(<Calendario />);
  expect(await screen.findByText("Nenhum treino concluído ainda.")).toBeTruthy();
});

it("lista os treinos concluídos", async () => {
  await registrarConclusao("Pernas");
  await render(<Calendario />);
  expect(await screen.findByText("Pernas")).toBeTruthy();
  expect(screen.getByText(formatarDia(chaveHoje()))).toBeTruthy();
});

it("abre o popup ao tocar num dia concluído e fecha ao tocar em Fechar", async () => {
  await registrarConclusao("Pernas");
  await render(<Calendario />);
  await screen.findByText("Pernas");

  expect(screen.queryByText("Fechar")).toBeNull();

  await fireEvent.press(screen.getByText(String(new Date().getDate())));
  expect(screen.getByText("Fechar")).toBeTruthy();

  await fireEvent.press(screen.getByText("Fechar"));
  expect(screen.queryByText("Fechar")).toBeNull();
});