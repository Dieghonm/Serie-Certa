import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { BotaoDev } from "@/components/BotaoDev";
import { FundoTela } from "@/components/FundoTela";
import { MenuCabecalho } from "@/components/MenuCabecalho";
import { useTema } from "@/styles/tema";
import { PopupHost } from "@/components/PopupHost";

import { useEffect } from "react";
import { Platform } from "react-native";


export default function RootLayout() {
  const { cores } = useTema();

  useEffect(() => {
    if (Platform.OS !== "web") {
      import("react-native-google-mobile-ads").then(({ default: mobileAds }) => {
        mobileAds().initialize();
      });
    }
  }, []);


  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenLayout={({ children }) => <FundoTela>{children}</FundoTela>}
        screenOptions={{
          headerStyle: { backgroundColor: cores.header },
          headerTintColor: cores.textoHeader,
          headerTitleStyle: { fontWeight: "800", fontSize: 20 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: cores.fundoBase },
          headerRight: () => <MenuCabecalho />,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Série Certa" }} />
        <Stack.Screen name="perfil" options={{ title: "Perfil" }} />
        <Stack.Screen name="montar" options={{ title: "Montar série" }} />
        <Stack.Screen name="historico" options={{ title: "Histórico" }} />
        <Stack.Screen name="arquivadas" options={{ title: "Séries arquivadas" }} />
        <Stack.Screen name="compartilhar" options={{ title: "Compartilhar" }} />
        <Stack.Screen name="contato" options={{ title: "Contato" }} />
        <Stack.Screen
          name="serie/[id]"
          options={{ title: "Série", headerRight: () => null }}
        />
      </Stack>
      <PopupHost />
      {/* <BotaoDev /> */}
    </>
  );
}