import React, {useState} from 'react';
import { Text, View, StyleSheet, FlatList } from "react-native";
// SafeAreaView do context é superior ao nativo, pois tem suporte a Android e iOS
import { SafeAreaView } from "react-native-safe-area-context";
import TarefaItem from "./components/TarefaItem";

export default function App() {
  // estado inicial: nossa fonte da verdade 
  const [tarefas, setTarefas] = useState([
    { id: '1', titulo: 'Comprar ingredientes' },
    { id: '2', titulo: 'Finalizar curso de Gestos' },
    { id: '3', titulo: 'Lavar o carro' },
  ]);

  // Função disparada pelo gesto de exclusão
  const excluirTarefa = (id: string) => {
    // S: Pensamento Analitico - usamos filter para criar uma NOVA, ID exluido
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Tarefas</Text>
        <Text style={styles.subtitle}> Arraste para o lado para excluir </Text>
      </View>
     <FlatList
        data={tarefas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TarefaItem titulo={item.titulo} onDelete={() => excluirTarefa(item.id)} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma tarefa pendente!</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 20, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#ddd' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#lalala' },
  subtitle: { fontSize: 14, color: '#888', marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#aaa' },
});
