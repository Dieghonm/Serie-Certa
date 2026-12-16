import { criarSeriesIniciais } from "@/data/seriesIniciais";
import { buscarPorId, buscarTodos, nomeDoGrupo } from "@/utils/exercicios";


describe("exercicios.json", () => {
  const todos = buscarTodos();

  it("não tem ids repetidos", () => {
    const ids = todos.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("todo grupo principal tem nome de exibição", () => {
    for (const e of todos) {
      expect(nomeDoGrupo(e.grupoPrincipal)).not.toBe(e.grupoPrincipal);
    }
  });
    it("todo exercício tem um número único", () => {
    const codigos = todos.map((e) => e.codigo);
    expect(codigos.every((c) => Number.isInteger(c) && (c as number) > 0)).toBe(true);
    expect(new Set(codigos).size).toBe(codigos.length);
  });
});

describe("séries iniciais", () => {
  it("só usam exercícios que existem no JSON", () => {
    for (const serie of criarSeriesIniciais()) {
      for (const item of serie.exercicios) {
        expect({ serie: serie.nome, id: item.exercicioId, achou: !!buscarPorId(item.exercicioId) })
          .toMatchObject({ achou: true });
      }
    }
  });

  
});



it("buscarPorId devolve undefined para id inexistente", () => {
  expect(buscarPorId("nao-existe")).toBeUndefined();
});

it("nomeDoGrupo devolve o próprio texto se o grupo não é conhecido", () => {
  expect(nomeDoGrupo("outro")).toBe("outro");
  expect(nomeDoGrupo("biceps")).toBe("Bíceps");
});