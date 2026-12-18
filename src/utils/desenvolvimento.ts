import AsyncStorage from "@react-native-async-storage/async-storage";
import { NIVEL_MAXIMO } from "@/gamificacao/balanceamento";
import { xpTotalDoNivel } from "@/gamificacao/nivel";

const CHAVE_XP = "serie-certa:xp";

export async function definirNivel(nivel: number): Promise<void> {
  const limitado = Math.min(Math.max(Math.floor(nivel), 1), NIVEL_MAXIMO);
  await AsyncStorage.setItem(CHAVE_XP, String(xpTotalDoNivel(limitado)));
}

export async function zerarXp(): Promise<void> {
  await AsyncStorage.setItem(CHAVE_XP, "0");
}