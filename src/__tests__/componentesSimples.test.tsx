import { fireEvent, render, screen } from "@testing-library/react-native";
import { jest } from "@jest/globals";
import { Botao } from "@/components/Botao";
import { Contador } from "@/components/contador";
import { CartaoTreino } from "@/components/cartaoTreino";
import { Treino } from "@/types/treino";

describe("Botao", () => {
  it("mostra o título e chama onPress", async () => {
    const aoPressionar = jest.fn();
    await render(<Botao titulo="Salvar" onPress={aoPressionar} />);
    await fireEvent.press(screen.getByText("Salvar"));
    expect(aoPressionar).toHaveBeenCalledTimes(1);
  });
});

describe("Contador", () => {
  it("mostra o valor com a unidade e dispara + e −", async () => {
    const onMenos = jest.fn();
    const onMais = jest.fn();
    await render(
      <Contador rotulo="Séries" valor={3} unidade="x" onMenos={onMenos} onMais={onMais} />
    );
    expect(screen.getByText("3x")).toBeTruthy();

    await fireEvent.press(screen.getByLabelText("Aumentar séries"));
    await fireEvent.press(screen.getByLabelText("Diminuir séries"));
    expect(onMais).toHaveBeenCalledTimes(1);
    expect(onMenos).toHaveBeenCalledTimes(1);
  });
});

describe("CartaoTreino", () => {
  const treino: Treino = {
    id: "t1",
    nome: "Pernas",
    arquivado: false,
    criadoEm: "2026-01-01T00:00:00.000Z",
    exercicios: [
      { exercicioId: "leg-press", series: 3, repeticoes: 12, carga: 0 },
      { exercicioId: "stiff", series: 3, repeticoes: 12, carga: 0 },
    ],
  };

  it("mostra o nome e a quantidade de exercícios", async () => {
    await render(<CartaoTreino treino={treino} onPress={jest.fn()} />);
    expect(screen.getByText("Pernas")).toBeTruthy();
    expect(screen.getByText("2 exercícios")).toBeTruthy();
  });

  it("chama onPress ao tocar", async () => {
    const aoPressionar = jest.fn();
    await render(<CartaoTreino treino={treino} onPress={aoPressionar} />);
    await fireEvent.press(screen.getByText("Pernas"));
    expect(aoPressionar).toHaveBeenCalledTimes(1);
  });
});