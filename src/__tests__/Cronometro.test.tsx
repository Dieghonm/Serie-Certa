import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { jest } from "@jest/globals";
import { Vibration } from "react-native";
import { Cronometro } from "@/components/cronometro";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

async function montar(duracao = 60) {
  const aoMudar = jest.fn();
  await render(<Cronometro duracao={duracao} onMudarDuracao={aoMudar} />);
  return aoMudar;
}

async function passar(ms: number) {
  await act(async () => {
    jest.advanceTimersByTime(ms);
  });
}

it("começa mostrando a duração configurada", async () => {
  await montar(60);
  expect(screen.getByText("01:00")).toBeTruthy();
});

it("ajusta de 10 em 10 segundos e avisa a nova duração", async () => {
  const aoMudar = await montar(60);
  await fireEvent.press(screen.getByLabelText("Aumentar 10 segundos"));
  expect(screen.getByText("01:10")).toBeTruthy();
  expect(aoMudar).toHaveBeenCalledWith(70);
});

it("não deixa a duração cair abaixo de 10 segundos", async () => {
  const aoMudar = await montar(10);
  await fireEvent.press(screen.getByLabelText("Diminuir 10 segundos"));
  expect(screen.getByText("00:10")).toBeTruthy();
  expect(aoMudar).toHaveBeenCalledWith(10);
});

it("faz a contagem regressiva ao iniciar", async () => {
  await montar(60);
  await fireEvent.press(screen.getByLabelText("Iniciar descanso"));
  await passar(5000);
  expect(screen.getByText("00:55")).toBeTruthy();
});

function lerTempo() {
  return screen.getByText(/^\d{2}:\d{2}$/).props.children;
}

it("para a contagem", async () => {
  await montar(60);
  await fireEvent.press(screen.getByLabelText("Iniciar descanso"));
  await passar(5000);

  await fireEvent.press(screen.getByLabelText("Parar descanso"));
  const tempoAoParar = lerTempo();

  await passar(10000);
  expect(lerTempo()).toBe(tempoAoParar);
  expect(screen.getByLabelText("Iniciar descanso")).toBeTruthy();
});

it("vibra e volta à duração original quando termina", async () => {
  const vibrar = jest.spyOn(Vibration, "vibrate").mockImplementation(() => {});
  await montar(30);
  await fireEvent.press(screen.getByLabelText("Iniciar descanso"));
  await passar(30000);
  expect(vibrar).toHaveBeenCalledTimes(1);
  expect(screen.getByText("00:30")).toBeTruthy();
  expect(screen.getByLabelText("Iniciar descanso")).toBeTruthy();
});