import { fireEvent, render, screen } from "@testing-library/react-native";
import { CartaoExercicio } from "@/components/CartaoExercicio";

const exercicio = {
  id: "x", nome: "Rosca direta", descricao: "Flexione os cotovelos.",
  img: "", grupoPrincipal: "biceps", gruposSecundarios: [],
};
const item = { exercicioId: "x", series: 3, repeticoes: 12, carga: 7.5 };

function montar(concluido = false, onAlternarConcluido = jest.fn()) {
  return render(
    <CartaoExercicio
      numero={1} exercicio={exercicio} item={item} editavel
      concluido={concluido} onEditar={jest.fn()}
      onAlternarConcluido={onAlternarConcluido}
    />
  );
}

it("mostra séries, repetições e carga no resumo", async () => {
  await montar();
  expect(screen.getByText("3 × 12 · 7,5 kg")).toBeTruthy();
});

it("recolhe o cartão quando concluído", async () => {
  await montar(true);
  expect(screen.queryByText("Flexione os cotovelos.")).toBeNull();
});

it("chama o callback ao marcar como concluído", async () => {
  const aoAlternar = jest.fn();
  await montar(false, aoAlternar);
  await fireEvent.press(screen.getByLabelText("Marcar exercício como concluído"));
  expect(aoAlternar).toHaveBeenCalledTimes(1);
});