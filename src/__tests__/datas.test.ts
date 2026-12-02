import { chaveDia, formatarDia } from "@/utils/datas";

describe("datas", () => {
  it("monta a chave com mês e dia com dois dígitos", () => {
    expect(chaveDia(2026, 0, 5)).toBe("2026-01-05");
    expect(chaveDia(2026, 11, 31)).toBe("2026-12-31");
  });

  it("formata a chave por extenso", () => {
    expect(formatarDia("2026-03-09")).toBe("9 de Março de 2026");
  });
});