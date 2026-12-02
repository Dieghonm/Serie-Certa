import { fireEvent, render, screen } from "@testing-library/react-native";
import { jest } from "@jest/globals";
import { EditarExercicio } from "@/components/EditarExercicio";

const item = { exercicioId: "x", series: 3, repeticoes: 12, carga: 7.5 };

async function montar(sobrescrever = {}) {
  const aoSalvar = jest.fn();
  await render(
    <EditarExercicio
      nome="Rosca direta"
      item={{ ...item, ...sobrescrever }}
      emSegundos={false}
      posicao={2}
      total={5}
      onSubir={jest.fn()}
      onDescer={jest.fn()}
      onSalvar={aoSalvar}
      onFechar={jest.fn()}
    />
  );
  return aoSalvar;
}

it("mostra a carga com vírgula", async () => {
  await montar();
  expect(screen.getByDisplayValue("7,5")).toBeTruthy();
});

it("converte a vírgula digitada em número ao salvar", async () => {
  const aoSalvar = await montar();
  await fireEvent.changeText(screen.getByDisplayValue("7,5"), "10,5");
  await fireEvent.press(screen.getByText("Salvar"));
  expect(aoSalvar).toHaveBeenCalledWith(expect.objectContaining({ carga: 10.5 }));
});

it("mantém a carga anterior se o valor digitado for inválido", async () => {
  const aoSalvar = await montar();
  await fireEvent.changeText(screen.getByDisplayValue("7,5"), "abc");
  await fireEvent.press(screen.getByText("Salvar"));
  expect(aoSalvar).toHaveBeenCalledWith(expect.objectContaining({ carga: 7.5 }));
});

it("não deixa as séries ficarem abaixo de 1", async () => {
  const aoSalvar = await montar({ series: 1 });
  await fireEvent.press(screen.getByLabelText("Diminuir séries"));
  await fireEvent.press(screen.getByText("Salvar"));
  expect(aoSalvar).toHaveBeenCalledWith(expect.objectContaining({ series: 1 }));
});

it("remove espaços do comentário ao salvar", async () => {
  const aoSalvar = await montar();
  await fireEvent.changeText(
    screen.getByPlaceholderText("Ex: subir a carga na próxima semana"),
    "  subir carga  "
  );
  await fireEvent.press(screen.getByText("Salvar"));
  expect(aoSalvar).toHaveBeenCalledWith(
    expect.objectContaining({ comentario: "subir carga" })
  );
});