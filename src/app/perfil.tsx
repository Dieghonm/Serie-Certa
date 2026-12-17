import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { BarraProgressoNivel } from "@/components/BarraProgressoNivel";
import { IconeNivel } from "@/components/IconeNivel";
import { Seletor } from "@/components/Seletor";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { corDoNivel } from "@/gamificacao/icone";
import { calcularNivel, xpTotalDoNivel } from "@/gamificacao/nivel";
import { calcularProgressoSemana } from "@/gamificacao/progressoSemana";
import {
  RECOMPENSAS,
  estaDesbloqueada,
  proximoMarco,
} from "@/gamificacao/recompensas";
import { useEstilosPerfil } from "@/styles/telas/perfil";
import { listarConclusoes } from "@/utils/armazenamento";
import { chaveHoje } from "@/utils/datas";
import { formatarNumero } from "@/utils/numeros";
import { salvarGenero, useGenero, type Genero } from "@/utils/preferencias";

const OPCOES_BONECO: { valor: Genero; rotulo: string }[] = [
  { valor: "male", rotulo: "Masculino" },
  { valor: "female", rotulo: "Feminino" },
];

type Dados = {
  xpTotal: number;
  datas: string[];
  treinos: number;
};

function Estatistica({ rotulo, valor }: { rotulo: string; valor: string }) {
  const estilos = useEstilosPerfil();

  return (
    <View style={estilos.estatistica}>
      <Text style={estilos.valorEstatistica}>{valor}</Text>
      <Text style={estilos.rotuloEstatistica}>{rotulo}</Text>
    </View>
  );
}

export default function Perfil() {
  const estilos = useEstilosPerfil();
  const genero = useGenero();
  const [dados, setDados] = useState<Dados>({ xpTotal: 0, datas: [], treinos: 0 });

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const [xpTotal, conclusoes] = await Promise.all([
          lerXpTotal(),
          listarConclusoes(),
        ]);
        setDados({
          xpTotal,
          datas: conclusoes.map((c) => c.data),
          treinos: conclusoes.length,
        });
      }
      carregar();
    }, [])
  );

  const info = calcularNivel(dados.xpTotal);
  const cor = corDoNivel(info.nivel);
  const semana = calcularProgressoSemana(dados.datas, chaveHoje());
  const marco = proximoMarco(info.nivel);
  const faltamNivel = info.xpNecessario - info.xpNoNivel;
  const idsProximos = new Set(
    marco === null ? [] : marco.recompensas.map((r) => `${r.tipo}-${r.id}`)
  );

  const textoFaltam = info.maximo
    ? "Nível máximo alcançado"
    : `Faltam ${formatarNumero(faltamNivel)} XP para o nível ${info.nivel + 1}`;
  const textoXpNoNivel = info.maximo
    ? "MÁXIMO"
    : `${formatarNumero(info.xpNoNivel)} / ${formatarNumero(info.xpNecessario)} XP`;
  const xpDoProximo = info.maximo
    ? "—"
    : `${formatarNumero(xpTotalDoNivel(info.nivel + 1))} XP`;

  return (
    <ScrollView style={estilos.area} contentContainerStyle={estilos.conteudo}>
      <View style={estilos.cartao}>
        <View style={estilos.heroi}>
          <IconeNivel nivel={info.nivel} tamanho={112} />
          <Text style={estilos.nivel}>{`Nível ${info.nivel}`}</Text>
          <Text style={estilos.subtitulo}>
            {`${formatarNumero(info.xpTotal)} XP no total`}
          </Text>
        </View>

        <View style={estilos.barraBloco}>
          <BarraProgressoNivel cor={cor} progresso={info.progresso} />
          <View style={estilos.linhaBarra}>
            <Text style={estilos.textoBarra}>{textoXpNoNivel}</Text>
            <Text style={estilos.textoBarra}>
              {`${Math.floor(info.progresso * 100)}%`}
            </Text>
          </View>
        </View>

        <Text style={estilos.faltam}>{textoFaltam}</Text>
      </View>

      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Próximo prêmio</Text>
        {marco === null ? (
          <Text style={estilos.premioInfo}>Você já desbloqueou todos os prêmios!</Text>
        ) : (
          <>
            {marco.recompensas.map((r) => (
              <View key={`${r.tipo}-${r.id}`} style={estilos.premioLinha}>
                <Text style={estilos.premioIcone}>
                  {r.tipo === "paleta" ? "🎨" : "🖼️"}
                </Text>
                <Text style={estilos.premioNome}>{r.nome}</Text>
              </View>
            ))}
            <Text style={estilos.premioInfo}>
              {`Nível ${marco.nivel} · faltam ${formatarNumero(
                Math.max(0, xpTotalDoNivel(marco.nivel) - info.xpTotal)
              )} XP`}
            </Text>
          </>
        )}
      </View>

      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Seus números</Text>
        <View style={estilos.grade}>
          <Estatistica rotulo="XP total" valor={formatarNumero(info.xpTotal)} />
          <Estatistica
            rotulo="XP neste nível"
            valor={
              info.maximo
                ? "MÁXIMO"
                : `${formatarNumero(info.xpNoNivel)}/${formatarNumero(info.xpNecessario)}`
            }
          />
          <Estatistica
            rotulo={info.maximo ? "Nível máximo" : `Nível ${info.nivel + 1} com`}
            valor={xpDoProximo}
          />
          <Estatistica rotulo="Treinos concluídos" valor={String(dados.treinos)} />
          <Estatistica
            rotulo="Esta semana"
            valor={`${Math.min(semana.diasNaSemana, semana.meta)}/${semana.meta}`}
          />
          <Estatistica
            rotulo="Semanas seguidas"
            valor={String(semana.semanasSeguidas)}
          />
        </View>
      </View>

      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Boneco</Text>
        <Seletor
          opcoes={OPCOES_BONECO}
          valor={genero}
          onMudar={(novo) => salvarGenero(novo)}
        />
      </View>

      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Todos os prêmios</Text>
        {RECOMPENSAS.map((r) => {
          const liberado = estaDesbloqueada(r.tipo, r.id, info.nivel);
          const proxima = idsProximos.has(`${r.tipo}-${r.id}`);

          return (
            <View
              key={`${r.tipo}-${r.id}`}
              style={[estilos.linhaPremio, proxima && estilos.linhaProxima]}
            >
              <Text style={estilos.marca}>{liberado ? "✓" : "🔒"}</Text>
              <Text
                style={[estilos.nomeLinha, !liberado && estilos.nomeLinhaBloqueado]}
              >
                {r.nome}
              </Text>
              <Text style={estilos.nivelLinha}>
                {r.nivel <= 1 ? "Desde o início" : `Nível ${r.nivel}`}
              </Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}