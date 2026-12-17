import {
  calcularProgressoSemana,
  mensagemDaSemana,
} from "@/gamificacao/progressoSemana";
import type { GanhoXp } from "@/gamificacao/xp";
import { chaveDia } from "@/utils/datas";

const HOJE = "2026-03-02";

function tresDiasDaSemana(segunda: Date): string[] {
  return [0, 1, 2].map((i) => {
    const d = new Date(segunda.getFullYear(), segunda.getMonth(), segunda.getDate() + i);
    return chaveDia(d.getFullYear(), d.getMonth(), d.getDate());
  });
}

function semanasCompletasAntes(quantidade: number): string[] {
  return Array.from({ length: quantidade }, (_, k) =>
    tresDiasDaSemana(new Date(2026, 2, 2 - 7 * (k + 1)))
  ).flat();
}

describe("progresso da semana", () => {
  it("começa zerado sem treinos", () => {
    expect(calcularProgressoSemana([], HOJE)).toEqual({
      diasNaSemana: 0,
      meta: 3,
      metaCumprida: false,
      semanasSeguidas: 0,
    });
  });

  it("não quebra a sequência com a semana atual ainda incompleta", () => {
    const datas = [...semanasCompletasAntes(2), HOJE];
    expect(calcularProgressoSemana(datas, HOJE)).toMatchObject({
      diasNaSemana: 1,
      metaCumprida: false,
      semanasSeguidas: 2,
    });
  });

  it("conta a semana atual quando a meta é cumprida", () => {
    const datas = [
      ...semanasCompletasAntes(1),
      "2026-03-02",
      "2026-03-03",
      "2026-03-04",
    ];
    expect(calcularProgressoSemana(datas, "2026-03-04")).toMatchObject({
      diasNaSemana: 3,
      metaCumprida: true,
      semanasSeguidas: 2,
    });
  });

  it("zera a sequência se a semana anterior ficou incompleta", () => {
    const datas = ["2026-02-23", "2026-02-24", "2026-03-02"];
    expect(calcularProgressoSemana(datas, HOJE).semanasSeguidas).toBe(0);
  });

  it("não limita a contagem a 6 semanas", () => {
    const datas = [...semanasCompletasAntes(8), HOJE];
    expect(calcularProgressoSemana(datas, HOJE).semanasSeguidas).toBe(8);
  });
});

describe("mensagem da semana", () => {
  const ganho: GanhoXp = {
    data: "2026-03-04",
    exercicios: 90,
    conclusao: 50,
    impulso: 0,
    metaSemana: 0,
    diasExtras: 0,
    constancia: 0,
    total: 140,
    jaTreinouHoje: false,
  };
  const progresso = {
    diasNaSemana: 2,
    meta: 3,
    metaCumprida: false,
    semanasSeguidas: 0,
  };

  it("não mostra nada no segundo treino do dia", () => {
    expect(mensagemDaSemana({ ...ganho, jaTreinouHoje: true }, progresso)).toBeNull();
  });

  it("mostra o andamento quando a meta ainda não foi batida", () => {
    expect(mensagemDaSemana(ganho, progresso)).toBe("2 de 3 esta semana");
  });

  it("comemora a primeira semana completa", () => {
    const r = mensagemDaSemana(
      { ...ganho, metaSemana: 100 },
      { ...progresso, diasNaSemana: 3, metaCumprida: true, semanasSeguidas: 1 }
    );
    expect(r).toBe("Semana completa!");
  });

  it("comemora semanas seguidas sem falhar", () => {
    const r = mensagemDaSemana(
      { ...ganho, metaSemana: 100 },
      { ...progresso, diasNaSemana: 3, metaCumprida: true, semanasSeguidas: 4 }
    );
    expect(r).toBe("4ª semana sem falhar!");
  });

  it("avisa do dia extra", () => {
    const r = mensagemDaSemana(
      { ...ganho, diasExtras: 50 },
      { ...progresso, diasNaSemana: 4, metaCumprida: true, semanasSeguidas: 2 }
    );
    expect(r).toBe("Dia extra na semana!");
  });
});