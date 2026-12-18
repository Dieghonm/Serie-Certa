import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { xpTotalDoNivel } from "@/gamificacao/nivel";

const CHAVE_XP = "serie-certa:xp";

async function lerXp(): Promise<number> {
  const texto = await AsyncStorage.getItem(CHAVE_XP);
  const numero = Number(texto);
  return texto !== null && Number.isFinite(numero) && numero > 0 ? numero : 0;
}

async function aplicar(xp: number) {
  await AsyncStorage.setItem(CHAVE_XP, String(xp));
  router.replace("/perfil");
}

type PropsBotao = {
  rotulo: string;
  onPress: () => void;
};

function Botao({ rotulo, onPress }: PropsBotao) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#E5484D",
        borderRadius: 999,
        paddingVertical: 8,
        paddingHorizontal: 12,
        opacity: 0.92,
      }}
    >
      <Text style={{ color: "#FFFFFF", fontWeight: "800", fontSize: 12 }}>
        {rotulo}
      </Text>
    </Pressable>
  );
}

export function BotaoDev() {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        right: 12,
        bottom: insets.bottom + 90,
        gap: 6,
        alignItems: "flex-end",
      }}
    >
      <Botao rotulo="NÍVEL 100" onPress={() => aplicar(xpTotalDoNivel(100))} />
      <Botao
        rotulo="+1000 XP"
        onPress={async () => aplicar((await lerXp()) + 1000)}
      />
      <Botao rotulo="ZERAR" onPress={() => aplicar(0)} />
    </View>
  );
}