import { act, render, screen } from "@testing-library/react-native";
import { jest } from "@jest/globals";
import { Celebracao } from "@/components/Celebracao";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

it("mostra a frase e o subtitulo sem subida de nível", async () => {
  await render(<Celebracao frase="Mandou bem!" subtitulo="Pernas · +140 XP" />);
  expect(screen.getByText("Mandou bem!")).toBeTruthy();
  expect(screen.getByText("Pernas · +140 XP")).toBeTruthy();
  expect(screen.getByText("🎉")).toBeTruthy();
});

it("mostra a linha da semana quando recebe", async () => {
  await render(
    <Celebracao
      frase="Mandou bem!"
      subtitulo="Pernas · +240 XP"
      linhaSemana="4ª semana sem falhar!"
    />
  );
  expect(screen.getByText("4ª semana sem falhar!")).toBeTruthy();
});

it("começa no nível antigo e troca para o novo", async () => {
  await render(
    <Celebracao
      frase="Subiu de nível!"
      subtitulo="Pernas · +200 XP"
      nivel={5}
      nivelAnterior={4}
    />
  );
  expect(screen.getByText("4")).toBeTruthy();
  expect(screen.queryByText("5")).toBeNull();
  expect(screen.queryByText("🎉")).toBeNull();

  await act(async () => {
    jest.advanceTimersByTime(800);
  });

  expect(screen.getByText("5")).toBeTruthy();
  expect(screen.queryByText("4")).toBeNull();
});