import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { FlatList, Text, View } from "react-native";
import {
  listarConclusoes,
  listarTreinos,
  prepararSeriesIniciais,
} from "@/utils/armazenamento";
import { chaveHoje } from "@/utils/datas";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { calcularNivel, type InfoNivel } from "@/gamificacao/nivel";
import {
  calcularProgressoSemana,
  type ProgressoSemana,
} from "@/gamificacao/progressoSemana";
import { Conclusao, Treino } from "@/types/treino";
import { useEstilosInicio } from "@/styles/telas/inicio";
import { Botao } from "@/components/Botao";
import { BarraNivel } from "@/components/BarraNivel";
import { CartaoTreino } from "@/components/cartaoTreino";
import { MapaMuscular } from "@/components/MapaMuscular";

export default function Inicio() {
  const [treinos, setTreinos] = useState<Treino[]>([]);
  const [conclusoes, setConclusoes] = useState<Conclusao[]>([]);
  const [nivel, setNivel] = useState<InfoNivel>(() => calcularNivel(0));
  const [semana, setSemana] = useState<ProgressoSemana>(() =>
    calcularProgressoSemana([], chaveHoje())
  );
  const estilosInicio = useEstilosInicio();

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        await prepararSeriesIniciais();
        const todos = await listarTreinos();
        setTreinos(todos.filter((t) => !t.arquivado));

        const lista = await listarConclusoes();
        setConclusoes(lista);
        setSemana(
          calcularProgressoSemana(
            lista.map((c) => c.data),
            chaveHoje()
          )
        );
        setNivel(calcularNivel(await lerXpTotal()));
      }
      carregar();
    }, [])
  );

  return (
    <View style={estilosInicio.container}>
      <BarraNivel
        info={nivel}
        semana={semana}
        onPress={() => router.push("/perfil")}
      />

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