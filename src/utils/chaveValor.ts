import Storage from "expo-sqlite/kv-store";

export function ler(chave: string): string | null {
  return Storage.getItemSync(chave);
}

export function gravar(chave: string, valor: string): void {
  Storage.setItemSync(chave, valor);
}