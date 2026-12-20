import { useCallback, useState, type ReactNode } from "react";
import { useFocusEffect } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { BarraProgressoNivel } from "@/components/BarraProgressoNivel";
import { IconeNivel } from "@/components/IconeNivel";
import { Seletor } from "@/components/Seletor";
import { lerXpTotal } from "@/gamificacao/armazenamento";
import { CONQUISTAS, conquistasCumpridas } from "@/gamificacao/conquistas";
import { analisarSemanas, escudosDeNivel } from "@/gamificacao/escudos";
import { corDoNivel } from "@/gamificacao/icone";
import { calcularNivel, xpTotalDoNivel } from "@/gamificacao/nivel";
import { calcularProgressoSemana } from "@/gamificacao/progressoSemana";
import {
  ICONES_RECOMPENSA,
  RECOMPENSAS,
  estaDesbloqueada,
  proximoMarco,
} from "@/gamificacao/recompensas";
import { tituloDoNivel } from "@/gamificacao/titulos";
import { useEstilosPerfil } from "@/styles/telas/perfil";
import { listarConclusoes } from "@/utils/armazenamento";
import { chaveHoje } from "@/utils/datas";
import { formatarNumero } from "@/utils/numeros";
import { salvarGenero, useGenero, type Genero } from "@/utils/preferencias";
import type { Conclusao } from "@/types/treino";

const OPCOES_BONECO: { valor: Genero; rotulo: string }[] = [
  { valor: "male", rotulo: "Masculino" },
  { valor: "female", rotulo: "Feminino" },
];

type Dados = {
  xpTotal: number;
  conclusoes: Conclusao[];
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

type PropsSecao = {
  titulo: string;
  contador?: string;
  children: ReactNode;
};

function Secao({ titulo, contador, children }: PropsSecao) {
  const estilos = useEstilosPerfil();
  const [aberta, setAberta] = useState(false);

  return (
    <View style={estilos.cartao}>
      <Pressable
        onPress={() => setAberta((atual) => !atual)}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityState={{ expanded: aberta }}
        accessibilityLabel={`${titulo}, ${aberta ? "recolher" : "expandir"}`}
        style={estilos.cabecalhoCartao}
      >
        <Text style={estilos.titulo}>{titulo}</Text>
        <View style={estilos.direitaCabecalho}>
          {contador !== undefined && (
            <Text style={estilos.contadorConquistas}>{contador}</Text>
          )}
          <Text style={estilos.setaSecao}>{aberta ? "▲" : "▼"}</Text>
        </View>
      </Pressable>

      {aberta && children}
    </View>
  );
}

function CartaoPremios({ nivel, xpTotal }: { nivel: number; xpTotal: number }) {
  const estilos = useEstilosPerfil();
  const [aberto, setAberto] = useState(false);
  const marco = proximoMarco(nivel);
  const ganhos = RECOMPENSAS.filter((r) => estaDesbloqueada(r.tipo, r.id, nivel));

  return (
    <View style={estilos.cartao}>
      <Pressable
        onPress={() => setAberto((atual) => !atual)}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityState={{ expanded: aberto }}
        accessibilityLabel={`Próximo prêmio, ${aberto ? "recolher" : "expandir"}`}
        style={estilos.cabecalhoCartao}
      >
        <Text style={estilos.titulo}>Próximo prêmio</Text>
        <View style={estilos.direitaCabecalho}>
          <Text style={estilos.contadorConquistas}>{`${ganhos.length} ganhos`}</Text>
          <Text style={estilos.setaSecao}>{aberto ? "▲" : "▼"}</Text>
        </View>
      </Pressable>

      {marco === null ? (
        <Text style={estilos.premioInfo}>Você já desbloqueou todos os prêmios!</Text>
      ) : (
        <>
          {marco.recompensas.map((r) => (
            <View key={`${r.tipo}-${r.id}`} style={estilos.premioLinha}>
              <Text style={estilos.premioIcone}>{ICONES_RECOMPENSA[r.tipo]}</Text>
              <Text style={estilos.premioNome}>{r.nome}</Text>
            </View>
          ))}
          <Text style={estilos.premioInfo}>
            {`Nível ${marco.nivel} · faltam ${formatarNumero(
              Math.max(0, xpTotalDoNivel(marco.nivel) - xpTotal)
            )} XP`}
          </Text>
        </>
      )}

      {aberto && (
        <View style={estilos.listaGanhos}>
          <Text style={estilos.titulo}>Já ganhos</Text>
          {ganhos.map((r) => (
            <View key={`${r.tipo}-${r.id}`} style={estilos.linhaPremio}>
              <Text style={estilos.marca}>✓</Text>
              <Text style={estilos.nomeLinha}>
                {`${ICONES_RECOMPENSA[r.tipo]} ${r.nome}`}
              </Text>
              <Text style={estilos.nivelLinha}>
                {r.nivel <= 1 ? "Desde o início" : `Nível ${r.nivel}`}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default function Perfil() {
  const estilos = useEstilosPerfil();
  const genero = useGenero();
  const [dados, setDados] = useState<Dados>({ xpTotal: 0, conclusoes: [] });

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const [xpTotal, conclusoes] = await Promise.all([
          lerXpTotal(),
          listarConclusoes(),
        ]);
        setDados({ xpTotal, conclusoes });
      }
      carregar();
    }, [])
  );

  const info = calcularNivel(dados.xpTotal);
  const cor = corDoNivel(info.nivel);
  const titulo = tituloDoNivel(info.nivel);
  const datas = dados.conclusoes.map((c) => c.data);
  const bonus = escudosDeNivel(info.nivel);
  const semana = calcularProgressoSemana(datas, chaveHoje(), bonus);
  const situacao = analisarSemanas(datas, chaveHoje(), bonus);
  const faltamNivel = info.xpNecessario - info.xpNoNivel;
  const idsConquistas = new Set(
    conquistasCumpridas(dados.conclusoes, dados.xpTotal).map((c) => c.id)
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
          <View style={estilos.selo}>
            <Text style={estilos.textoSelo}>{titulo.nome}</Text>
          </View>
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

        <View style={estilos.blocoBoneco}>
          <Text style={estilos.titulo}>Boneco</Text>
          <Seletor
            opcoes={OPCOES_BONECO}
            valor={genero}
            onMudar={(novo) => salvarGenero(novo)}
          />
        </View>
      </View>

      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Escudos de sequência</Text>
        <View style={estilos.premioLinha}>
          <Text style={estilos.premioIcone}>🛡️</Text>
          <Text style={estilos.premioNome}>{`${situacao.escudos} disponível(is)`}</Text>
        </View>
        <Text style={estilos.premioInfo}>
          Você ganha 1 escudo a cada 2 semanas seguidas com a meta cumprida (até 3
          guardados) e alguns níveis também dão um. Quando uma semana termina sem a
          meta, um escudo é usado e a sequência continua.
        </Text>
        {situacao.protegidas > 0 && (
          <Text style={estilos.premioInfo}>
            {`Semanas protegidas até agora: ${situacao.protegidas}`}
          </Text>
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
          <Estatistica
            rotulo="Treinos concluídos"
            valor={String(dados.conclusoes.length)}
          />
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

      <Secao
        titulo="Conquistas"
        contador={`${idsConquistas.size}/${CONQUISTAS.length}`}
      >
        <View style={estilos.grade}>
          {CONQUISTAS.map((c) => {
            const feita = idsConquistas.has(c.id);
            return (
              <View
                key={c.id}
                style={[estilos.conquista, !feita && estilos.conquistaBloqueada]}
              >
                <Text style={estilos.conquistaIcone}>{feita ? c.icone : "🔒"}</Text>
                <Text style={estilos.conquistaNome}>{c.nome}</Text>
                <Text style={estilos.conquistaDescricao}>{c.descricao}</Text>
              </View>
            );
          })}
        </View>
      </Secao>
      <CartaoPremios nivel={info.nivel} xpTotal={dados.xpTotal} />
    </ScrollView>
  );
}