import { useState } from "react";
import { Modal, Platform, Pressable, Text, View } from "react-native";
import { router, usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Configuracoes } from "@/components/Configuracoes";
import { estilosMenuCabecalho as estilos } from "@/styles/components/menuCabecalho";

const ITENS = [
  { rotulo: "Treinos", icone: "🏋️", rota: "/" },
  { rotulo: "Histórico", icone: "📅", rota: "/historico" },
  { rotulo: "Compartilhar", icone: "🔗", rota: "/compartilhar" },
  { rotulo: "Contato", icone: "✉️", rota: "/contato" },
] as const;

type Rota = (typeof ITENS)[number]["rota"];

export function MenuCabecalho() {
  const [aberto, setAberto] = useState(false);
  const [config, setConfig] = useState(false);
  const caminho = usePathname();
  const insets = useSafeAreaInsets();
  const topo = insets.top + (Platform.OS === "ios" ? 44 : 56) + 4;

  function ir(rota: Rota) {
    setAberto(false);
    if (caminho !== rota) router.navigate(rota);
  }

  function abrirConfiguracoes() {
    setAberto(false);
    // O iOS precisa que um popup feche antes de abrir outro.
    setTimeout(() => setConfig(true), Platform.OS === "ios" ? 350 : 0);
  }

  return (
    <>
      <Pressable
        style={estilos.botao}
        onPress={() => setAberto(true)}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Abrir menu"
      >
        <Text style={estilos.textoBotao}>☰</Text>
      </Pressable>

      <Modal
        visible={aberto}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setAberto(false)}
      >
        <Pressable
          style={[estilos.fundo, { paddingTop: topo }]}
          onPress={() => setAberto(false)}
        >
          <Pressable style={estilos.cartao} onPress={() => {}}>
            {ITENS.map((item) => {
              const ativo = caminho === item.rota;
              return (
                <Pressable
                  key={item.rota}
                  style={[estilos.item, ativo && estilos.itemAtivo]}
                  onPress={() => ir(item.rota)}
                  accessibilityRole="button"
                >
                  <Text style={estilos.icone}>{item.icone}</Text>
                  <Text style={[estilos.textoItem, ativo && estilos.textoItemAtivo]}>
                    {item.rotulo}
                  </Text>
                </Pressable>
              );
            })}

            <Pressable
              style={estilos.item}
              onPress={abrirConfiguracoes}
              accessibilityRole="button"
            >
              <Text style={estilos.icone}>⚙️</Text>
              <Text style={estilos.textoItem}>Configurações</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>

      <Configuracoes visivel={config} onFechar={() => setConfig(false)} />
    </>
  );
}