import { Text, View } from "react-native";
import { useEstilosPopupExercicio } from "@/styles/components/popupExercicio";

// Troque o conteúdo deste componente pelo banner real da sua rede de anúncios.
export function BannerAnuncio() {
  const estilos = useEstilosPopupExercicio();
  return (
    <View style={estilos.banner} accessibilityLabel="Espaço de anúncio">
      <Text style={estilos.textoBanner}>Anúncio</Text>
    </View>
  );
}