import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FundoTela } from "@/components/FundoTela";
import { MenuCabecalho } from "@/components/MenuCabecalho";
import { cores } from "@/styles/tema";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenLayout={({ children }) => <FundoTela>{children}</FundoTela>}
        screenOptions={{
          headerStyle: { backgroundColor: cores.fundoBase },
          headerTintColor: cores.texto,
          headerTitleStyle: { fontWeight: "800", fontSize: 20 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: cores.fundoBase },
          headerRight: () => <MenuCabecalho />,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Série Certa" }} />
        <Stack.Screen name="montar" options={{ title: "Montar série" }} />
        <Stack.Screen name="historico" options={{ title: "Histórico" }} />
        <Stack.Screen name="arquivadas" options={{ title: "Séries arquivadas" }} />
        <Stack.Screen name="contato" options={{ title: "Contato" }} />
        <Stack.Screen name="compartilhar" options={{ title: "Compartilhar" }} />
        <Stack.Screen
          name="serie/[id]"
          options={{ title: "Série", headerRight: () => null }}
        />
      </Stack>
    </>
  );
}