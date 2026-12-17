import {
  calcularNivel,
  xpParaProximoNivel,
  xpTotalDoNivel,
} from "@/gamificacao/nivel";
import {
  calcularGanhoTreino,
  xpDoExercicio,
  type ExercicioParaXp,
} from "@/gamificacao/xp";

const medio: ExercicioParaXp = { dificuldade: "intermediario", cardio: false };
const iniciante: ExercicioParaXp = { dificuldade: "iniciante", cardio: false };

function treinoDe(quantidade: number, exercicio = medio) {
  return Array.from({ length: quantidade }, () => exercicio);
}

describe("curva de níveis", () => {
  it("usa os valores definidos para cada nível", () => {
    expect([1, 2, 3, 4, 5, 6].map(xpParaProximoNivel)).toEqual([
      200, 500, 550, 600, 1400, 1415,
    ]);
  });

  it("acumula o XP total de cada nível", () => {
    expect(xpTotalDoNivel(1)).toBe(0);
    expect(xpTotalDoNivel(5)).toBe(1850);
    expect(xpTotalDoNivel(10)).toBe(9000);
    expect(xpTotalDoNivel(100)).toBe(201825);
  });

  it("calcula o nível a partir do XP total", () => {
    expect(calcularNivel(0).nivel).toBe(1);
    expect(calcularNivel(199).nivel).toBe(1);
    expect(calcularNivel(200).nivel).toBe(2);
    expect(calcularNivel(9000).nivel).toBe(10);
    expect(calcularNivel(1_000_000)).toMatchObject({ nivel: 100, maximo: true });
  });

  it("calcula o progresso dentro do nível", () => {
    expect(calcularNivel(450)).toMatchObject({
      nivel: 2,
      xpNoNivel: 250,
      xpNecessario: 500,
      progresso: 0.5,
    });
  });
});

describe("XP por exercício", () => {
  it("varia com a dificuldade e o cardio", () => {
    expect(xpDoExercicio(iniciante)).toBe(10);
    expect(xpDoExercicio({ dificuldade: "avancado", cardio: false })).toBe(20);
    expect(xpDoExercicio({ dificuldade: "intermediario", cardio: true })).toBe(23);
    expect(xpDoExercicio({ dificuldade: "avancado", cardio: true })).toBe(30);
    expect(xpDoExercicio({ cardio: false })).toBe(15);
  });
});

describe("XP do treino", () => {
  it("leva ao nível 2 no primeiro treino", () => {
    const ganho = calcularGanhoTreino({
      exercicios: treinoDe(6),
      xpTotalAtual: 0,
      datasAnteriores: [],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ exercicios: 90, conclusao: 50, impulso: 60, total: 200 });
    expect(calcularNivel(ganho.total).nivel).toBe(2);
  });

  it("garante 1/3 do nível nos níveis 2 a 4", () => {
    const ganho = calcularGanhoTreino({
      exercicios: treinoDe(5, iniciante),
      xpTotalAtual: 200,
      datasAnteriores: [],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ impulso: 67, total: 167 });
  });

  it("garante 1/6 do nível nos níveis 5 a 9", () => {
    const ganho = calcularGanhoTreino({
      exercicios: treinoDe(6),
      xpTotalAtual: 1850,
      datasAnteriores: [],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ impulso: 94, total: 234 });
  });

  it("não arredonda a partir do nível 10", () => {
    const ganho = calcularGanhoTreino({
      exercicios: treinoDe(6),
      xpTotalAtual: 9000,
      datasAnteriores: [],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ impulso: 0, total: 140 });
  });

  it("não dá XP para o segundo treino do dia", () => {
    const ganho = calcularGanhoTreino({
      exercicios: treinoDe(6),
      xpTotalAtual: 9000,
      datasAnteriores: ["2026-03-04"],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ total: 0, jaTreinouHoje: true });
  });
});

describe("bônus da semana", () => {
  const base = { exercicios: treinoDe(6), xpTotalAtual: 9000 };

  it("paga a meta no 3º dia da semana", () => {
    const ganho = calcularGanhoTreino({
      ...base,
      datasAnteriores: ["2026-03-02", "2026-03-03"],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ metaSemana: 100, constancia: 0, total: 240 });
  });

  it("conta o domingo na mesma semana da segunda", () => {
    const ganho = calcularGanhoTreino({
      ...base,
      datasAnteriores: ["2026-03-02", "2026-03-03"],
      hoje: "2026-03-08",
    });
    expect(ganho.metaSemana).toBe(100);
  });

  it("começa uma nova semana na segunda", () => {
    const ganho = calcularGanhoTreino({
      ...base,
      datasAnteriores: ["2026-03-07", "2026-03-08"],
      hoje: "2026-03-09",
    });
    expect(ganho).toMatchObject({ metaSemana: 0, diasExtras: 0, total: 140 });
  });

  it("paga bônus por dia extra", () => {
    const ganho = calcularGanhoTreino({
      ...base,
      datasAnteriores: ["2026-03-02", "2026-03-03", "2026-03-04"],
      hoje: "2026-03-05",
    });
    expect(ganho).toMatchObject({ metaSemana: 0, diasExtras: 50, total: 190 });
  });

  it("paga constância por semanas seguidas com a meta cumprida", () => {
    const ganho = calcularGanhoTreino({
      ...base,
      datasAnteriores: [
        "2026-03-02", "2026-03-03",
        "2026-02-23", "2026-02-24", "2026-02-25",
        "2026-02-16", "2026-02-17", "2026-02-18",
      ],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ constancia: 50, total: 290 });
  });

  it("não paga constância se a semana anterior ficou incompleta", () => {
    const ganho = calcularGanhoTreino({
      ...base,
      datasAnteriores: ["2026-03-02", "2026-03-03", "2026-02-23", "2026-02-24"],
      hoje: "2026-03-04",
    });
    expect(ganho).toMatchObject({ constancia: 0, total: 240 });
  });
});