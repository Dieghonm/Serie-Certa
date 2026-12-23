import { BONECOS } from "@/gamificacao/recompensas";
import { useTema } from "@/styles/tema";
import { useBonecoSalvo } from "@/utils/preferencias";

export function useCoresBoneco(): { corpo: string; cabelo: string } {
  const { coresBoneco } = useTema();
  const salvo = useBonecoSalvo();
  const escolhido = BONECOS.find((b) => b.id === salvo);
  return escolhido?.cores ?? coresBoneco;
}