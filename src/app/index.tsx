import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { FlatList, Text, View } from "react-native";
import {
  listarConclusoes,
  listarTreinos,
  prepararSeriesIniciais,
} from "@/utils/armazenamento";
import { Conclusao, Treino } from "@/types/treino";
import { useEstilosInicio } from "@/styles/telas/inicio";
import { Botao } from "@/components/Botao";
import { CartaoTreino } from "@/components/cartaoTreino";
import { MapaMuscular } from "@/components/MapaMuscular";

export default function Inicio() {
  const [treinos, setTreinos] = useState<Treino[]>([]);
  const [conclusoes, setConclusoes] = useState<Conclusao[]>([]);
  const estilosInicio = useEstilosInicio();

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        await prepararSeriesIniciais();
        const todos = await listarTreinos();
        setTreinos(todos.filter((t) => !t.arquivado));
        setConclusoes(await listarConclusoes());
      }
      carregar();
    }, [])
  );

  return (
    <View style={estilosInicio.container}>
      <FlatList
        style={estilosInicio.areaLista}
        contentContainerStyle={estilosInicio.lista}
        data={treinos}
        keyExtractor={(t) => t.id}
        ListHeaderComponent={<MapaMuscular conclusoes={conclusoes} />}
        renderItem={({ item }) => (
          <CartaoTreino
            treino={item}
            onPress={() =>
              router.push({ pathname: "/serie/[id]", params: { id: item.id } })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={estilosInicio.vazio}>
            Nenhuma série ainda. Toque em &quot;Montar série&quot; para criar a primeira.
          </Text>
        }
      />

      <Botao titulo="Montar série" onPress={() => router.push("/montar")} />
      <Botao
        titulo="Histórico"
        variante="secundario"
        onPress={() => router.push("/historico")}
      />
    </View>
  );
}