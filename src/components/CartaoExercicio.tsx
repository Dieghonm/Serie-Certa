import { Pressable, Text, View } from "react-native";
import { useEstilosCartaoExercicio } from "@/styles/components/cartaoExercicio";
import { Exercicio } from "@/types/exercicio";
import { ExercicioDoTreino } from "@/types/treino";

type Props = {
  numero: number;
  exercicio: Exercicio;
  item: ExercicioDoTreino;
  editavel: boolean;
  concluido: boolean;
  onAbrir: () => void;
  onAlternarConcluido: () => void;
};

export function CartaoExercicio({
  numero, exercicio, item, editavel, concluido, onAbrir, onAlternarConcluido,
}: Props) {
  const estilos = useEstilosCartaoExercicio();

  const carga = String(item.carga).replace(".", ",");
  const unidade = exercicio.emMinutos ? " min" : exercicio.emSegundos ? " s" : "";
  const resumo =
    `${item.series} × ${item.repeticoes}${unidade}` +
    (item.carga > 0 ? ` · ${carga} kg` : "");

  return (
    <View style={[estilos.cartao, concluido && estilos.cartaoConcluido]}>
      <View style={estilos.cabecalho}>
        <Pressable
          style={estilos.areaTitulo}
          onPress={onAbrir}
          accessibilityRole="button"
          accessibilityLabel={`${exercicio.nome}, ver detalhes`}
        >
          <View style={estilos.numeroCaixa}>
            <Text style={estilos.numero}>{numero}</Text>
          </View>
          <View style={estilos.textos}>
            <Text style={estilos.nome} numberOfLines={2}>{exercicio.nome}</Text>
            <Text style={estilos.resumo}>{resumo}</Text>
          </View>
        </Pressable>

        {editavel && (
          <Pressable
            onPress={onAlternarConcluido}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={concluido ? "Reabrir exercício" : "Marcar exercício como concluído"}
            style={[estilos.botaoConcluir, concluido && estilos.botaoConcluirAtivo]}
          >
            <Text style={[estilos.textoConcluir, concluido && estilos.textoConcluirAtivo]}>✓</Text>
          </Pressable>
        )}

        <Pressable
          onPress={onAbrir}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Ver detalhes do exercício"
          style={estilos.botaoExpandir}
        >
          <Text style={estilos.textoExpandir}>›</Text>
        </Pressable>
      </View>
    </View>
  );
}