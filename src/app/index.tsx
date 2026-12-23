import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { FlatList, Text, View } from "react-native";
import {
  listarConclusoes,
  listarTreinos,
  prepararSeriesIniciais,
} from "@/utils/armazenamento";
import { chaveHoje } from "@/utils/datas";
import { atualizarCabecaEspecial } from "@/gamificacao/especiais";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { analisarSemanas, escudosDeNivel } from "@/gamificacao/escudos";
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
import { useEspacoInferior } from "@/utils/espacoInferior";

export default function Inicio() {
  const [treinos, setTreinos] = useState<Treino[]>([]);
  const [conclusoes, setConclusoes] = useState<Conclusao[]>([]);
  const [nivel, setNivel] = useState<InfoNivel>(() => calcularNivel(0));
  const [escudos, setEscudos] = useState(0);
  const [semana, setSemana] = useState<ProgressoSemana>(() =>
    calcularProgressoSemana([], chaveHoje())
  );
  const estilosInicio = useEstilosInicio();
  const paddingBottom = useEspacoInferior();

  useFocusEffect(
    useCallback(() => {
      atualizarCabecaEspecial();
      async function carregar() {
        await prepararSeriesIniciais();
        const todos = await listarTreinos();
        setTreinos(todos.filter((t) => !t.arquivado));

        const lista = await listarConclusoes();
        setConclusoes(lista);

        const info = calcularNivel(await lerXpTotal());
        const bonus = escudosDeNivel(info.nivel);
        const datas = lista.map((c) => c.data);
        const hoje = chaveHoje();

        setNivel(info);
        setSemana(calcularProgressoSemana(datas, hoje, bonus));
        setEscudos(analisarSemanas(datas, hoje, bonus).escudos);
      }
      carregar();
    }, [])
  );

  return (
    <View style={[estilosInicio.container, { paddingBottom }]}>
      <BarraNivel
        info={nivel}
        semana={semana}
        escudos={escudos}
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