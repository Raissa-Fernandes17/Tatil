import { GestureHandlerRootView, PanGestureHandlerEventPayload } from "react-native-gesture-handler";
import {Slot} from "expo-router";

export default function Layout() {
  return (
    // Sem este componente, nenhum gesto do app funciona
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Slot />
    </GestureHandlerRootView>
  );

}
