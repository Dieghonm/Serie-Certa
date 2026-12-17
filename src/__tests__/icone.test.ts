import {
  CORES_NIVEL,
  FORMATOS,
  corDoNivel,
  formatoDoNivel,
  nivelBrilhante,
} from "@/gamificacao/icone";

describe("cor do nível", () => {
  it("muda a cada nível e repete a cada 10", () => {
    expect(corDoNivel(1).nome).toBe("cinza");
    expect(corDoNivel(2).nome).toBe("verde");
    expect(corDoNivel(10).nome).toBe("arco-íris");
    expect(corDoNivel(11).nome).toBe("cinza");
    expect(corDoNivel(100).nome).toBe("arco-íris");
  });

  it("tem 10 cores diferentes", () => {
    expect(CORES_NIVEL).toHaveLength(10);
    expect(new Set(CORES_NIVEL.map((c) => c.nome)).size).toBe(10);
  });
});

describe("formato do nível", () => {
  it("muda a cada 10 níveis", () => {
    expect(formatoDoNivel(1)).toBe("circulo");
    expect(formatoDoNivel(10)).toBe("circulo");
    expect(formatoDoNivel(11)).toBe("quadrado");
    expect(formatoDoNivel(50)).toBe("estrela");
    expect(formatoDoNivel(51)).toBe("losango");
    expect(formatoDoNivel(91)).toBe("raio");
    expect(formatoDoNivel(100)).toBe("raio");
  });

  it("tem 10 formatos diferentes", () => {
    expect(new Set(FORMATOS).size).toBe(10);
  });
});

describe("brilho", () => {
  it("só existe no nível máximo", () => {
    expect(nivelBrilhante(99)).toBe(false);
    expect(nivelBrilhante(100)).toBe(true);
  });
});