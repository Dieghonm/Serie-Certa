import { useEffect, useState } from "react";
import { Animated, Easing, Text, useWindowDimensions } from "react-native";
import { estilosCelebracao as estilos } from "@/styles/components/celebracao";

type Props = {
  frase: string;
  subtitulo: string;
};

// x e y em fração da tela. Tudo termina antes dos 2 segundos.
const EXPLOSOES = [
  { x: 0.25, y: 0.28, atraso: 0, cor: "#FF7A45", raio: 90 },
  { x: 0.75, y: 0.22, atraso: 200, cor: "#FFD166", raio: 100 },
  { x: 0.5, y: 0.42, atraso: 450, cor: "#FFFFFF", raio: 110 },
  { x: 0.2, y: 0.62, atraso: 700, cor: "#EF476F", raio: 85 },
  { x: 0.8, y: 0.6, atraso: 900, cor: "#4CC9F0", raio: 95 },
];

const PARTICULAS = 16;

type PropsExplosao = {
  x: number;
  y: number;
  atraso: number;
  cor: string;
  raio: number;
};

function Explosao({ x, y, atraso, cor, raio }: PropsExplosao) {
  const [t] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animacao = Animated.timing(t, {
      toValue: 1,
      duration: 950,
      delay: atraso,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animacao.start();
    return () => animacao.stop();
  }, [t, atraso]);

  return (
    <>
      {Array.from({ length: PARTICULAS }, (_, i) => {
        const angulo = (i / PARTICULAS) * Math.PI * 2;
        const longe = i % 2 === 0;
        const alcance = longe ? raio : raio * 0.6;
        const tamanho = longe ? 8 : 5;
        const dx = Math.cos(angulo) * alcance;
        const dy = Math.sin(angulo) * alcance;

        return (
          <Animated.View
            key={i}
            style={[
              estilos.particula,
              {
                left: x - tamanho / 2,
                top: y - tamanho / 2,
                width: tamanho,
                height: tamanho,
                backgroundColor: cor,
                opacity: t.interpolate({
                  inputRange: [0, 0.08, 0.7, 1],
                  outputRange: [0, 1, 1, 0],
                }),
                transform: [
                  {
                    translateX: t.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, dx],
                    }),
                  },
                  {
                    // a última parte "cai" um pouco, como a gravidade
                    translateY: t.interpolate({
                      inputRange: [0, 0.6, 1],
                      outputRange: [0, dy * 0.85, dy + 28],
                    }),
                  },
                  {
                    scale: t.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 0.3],
                    }),
                  },
                ],
              },
            ]}
          />
        );
      })}
    </>
  );
}

export function Celebracao({ frase, subtitulo }: Props) {
  const { width, height } = useWindowDimensions();
  const [aparecer] = useState(() => new Animated.Value(0));
  const [pulo] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animacao = Animated.parallel([
      Animated.timing(aparecer, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(pulo, {
        toValue: 1,
        friction: 5,
        tension: 120,
        useNativeDriver: true,
      }),
    ]);
    animacao.start();
    return () => animacao.stop();
  }, [aparecer, pulo]);

  return (
    <Animated.View style={[estilos.fundo, { opacity: aparecer }]}>
      {EXPLOSOES.map((e, i) => (
        <Explosao
          key={i}
          x={e.x * width}
          y={e.y * height}
          atraso={e.atraso}
          cor={e.cor}
          raio={e.raio}
        />
      ))}

      <Animated.View
        style={[
          estilos.conteudo,
          {
            transform: [
              {
                scale: pulo.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={estilos.emoji}>🎉</Text>
        <Text style={estilos.frase}>{frase}</Text>
        <Text style={estilos.subtitulo}>{subtitulo}</Text>
      </Animated.View>
    </Animated.View>
  );
}