import { render, screen } from "@testing-library/react-native";
import { BarraNivel } from "@/components/BarraNivel";
import { calcularNivel } from "@/gamificacao/nivel";

const semana = {
  diasNaSemana: 2,
  meta: 3,
  metaCumprida: false,
  semanasSeguidas: 4,
};

it("mostra o nível e o XP dentro do nível", async () => {
  await render(<BarraNivel info={calcularNivel(450)} />);
  expect(screen.getByText("Nível 2")).toBeTruthy();
  expect(screen.getByText("250 / 500 XP")).toBeTruthy();
});

it("começa no nível 1 sem XP", async () => {
  await render(<BarraNivel info={calcularNivel(0)} />);
  expect(screen.getByText("Nível 1")).toBeTruthy();
  expect(screen.getByText("0 / 200 XP")).toBeTruthy();
});

it("mostra 'MÁXIMO' no nível 100", async () => {
  await render(<BarraNivel info={calcularNivel(1_000_000)} />);
  expect(screen.getByText("Nível 100")).toBeTruthy();
  expect(screen.getByText("MÁXIMO")).toBeTruthy();
});

it("mostra a legenda da semana com a sequência", async () => {
  await render(<BarraNivel info={calcularNivel(450)} semana={semana} />);
  expect(screen.getByText("2/3 esta semana · 4 semanas seguidas")).toBeTruthy();
});

it("mostra meta cumprida e singular na sequência", async () => {
  await render(
    <BarraNivel
      info={calcularNivel(450)}
      semana={{ ...semana, diasNaSemana: 3, metaCumprida: true, semanasSeguidas: 1 }}
    />
  );
  expect(screen.getByText("Meta da semana cumprida · 1 semana seguida")).toBeTruthy();
});

it("sem sequência mostra só o andamento", async () => {
  await render(
    <BarraNivel info={calcularNivel(450)} semana={{ ...semana, semanasSeguidas: 0 }} />
  );
  expect(screen.getByText("2/3 esta semana")).toBeTruthy();
});

it("não mostra a legenda quando não recebe a semana", async () => {
  await render(<BarraNivel info={calcularNivel(450)} />);
  expect(screen.queryByText(/esta semana/)).toBeNull();
});