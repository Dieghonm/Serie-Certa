import AsyncStorage from "@react-native-async-storage/async-storage";
import type { GanhoXp } from "@/gamificacao/xp";

const CHAVE_XP = "serie-certa:xp";
const CHAVE_GANHOS = "serie-certa:xp-ganhos";

export async function lerXpTotal(): Promise<number> {
  const texto = await AsyncStorage.getItem(CHAVE_XP);
  const numero = Number(texto);
  return texto !== null && Number.isFinite(numero) && numero > 0 ? numero : 0;
}

export async function listarGanhos(): Promise<GanhoXp[]> {
  const texto = await AsyncStorage.getItem(CHAVE_GANHOS);
  return texto === null ? [] : (JSON.parse(texto) as GanhoXp[]);
}

export async function registrarGanho(ganho: GanhoXp): Promise<number> {
  const [total, ganhos] = await Promise.all([lerXpTotal(), listarGanhos()]);
  const novoTotal = total + ganho.total;

  await AsyncStorage.multiSet([
    [CHAVE_XP, String(novoTotal)],
    [CHAVE_GANHOS, JSON.stringify([...ganhos, ganho])],
  ]);

  return novoTotal;
}