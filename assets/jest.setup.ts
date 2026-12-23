jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

// O SQLite não roda no Jest: guarda as preferências na memória
jest.mock("expo-sqlite/kv-store", () => {
  const dados = new Map();
  return {
    __esModule: true,
    default: {
      getItemSync: (k: string) => dados.get(k) ?? null,
      setItemSync: (k: string, v: string) => void dados.set(k, v),
    },
  };
});
