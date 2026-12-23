import { useSafeAreaInsets } from "react-native-safe-area-context";

const FOLGA = 12;

export function useEspacoInferior(): number {
  return useSafeAreaInsets().bottom + FOLGA;
}