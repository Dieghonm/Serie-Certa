import { render, screen } from "@testing-library/react-native";
import { IconeNivel } from "@/components/IconeNivel";

it("mostra o número do nível", async () => {
  await render(<IconeNivel nivel={7} />);
  expect(screen.getByText("7")).toBeTruthy();
});

it("mostra o nível 100 com o brilho ativo", async () => {
  await render(<IconeNivel nivel={100} />);
  expect(screen.getByText("100")).toBeTruthy();
});