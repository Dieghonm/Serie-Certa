import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  atualizarTreino, buscarTreino, criarTreino, excluirTreino,
  listarConclusoes, listarTreinos, prepararSeriesIniciais, registrarConclusao,
} from "@/utils/armazenamento";
import { chaveHoje } from "@/utils/datas";
import { Treino } from "@/types/treino";

const treino: Treino = {
  id: "t1", nome: "Teste", arquivado: false,
  criadoEm: "2026-01-01T00:00:00.000Z", exercicios: [],
};

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("séries iniciais", () => {
  it("cria as 3 séries só uma vez", async () => {
    await prepararSeriesIniciais();
    await prepararSeriesIniciais();
    expect(await listarTreinos()).toHaveLength(3);
  });

  it("não recria uma série inicial que foi excluída", async () => {
    await prepararSeriesIniciais();
    await excluirTreino("inicial-pernas");
    await prepararSeriesIniciais();
    expect(await buscarTreino("inicial-pernas")).toBeUndefined();
  });
});

describe("CRUD de treinos", () => {
  it("cria, atualiza e exclui", async () => {
    await criarTreino(treino);
    expect(await buscarTreino("t1")).toMatchObject({ nome: "Teste" });

    await atualizarTreino("t1", { arquivado: true });
    expect((await buscarTreino("t1"))?.arquivado).toBe(true);

    await excluirTreino("t1");
    expect(await listarTreinos()).toEqual([]);
  });
});

describe("conclusões", () => {
  it("registra a conclusão com a data de hoje", async () => {
    await registrarConclusao("Pernas");
    const [c] = await listarConclusoes();
    expect(c).toMatchObject({ nome: "Pernas", data: chaveHoje() });
  });
});