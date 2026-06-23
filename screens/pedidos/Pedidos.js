import {  View,  Text,  FlatList,  TouchableOpacity,  StyleSheet, } from 'react-native';
import { usePedidos } from '../../context/PedidosContext';
import { useTheme } from '../../context/ThemeContext';
import CardPedido from './components/CardPedidos';

export default function Pedidos({ navigation }) {
  const { pedidos } = usePedidos();
  const { temaEscuro } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: temaEscuro ? '#121212' : '#f9f9f9',
        },
      ]}
    >

      <Text
        style={[
          styles.titulo,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        Meus Pedidos
      </Text>

      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={() => (
          <Text
            style={[
              styles.vazio,
              {
                color: temaEscuro ? '#bbb' : '#888',
              },
            ]}
          >
            Você não tem nenhum pedido.
          </Text>
        )}
        renderItem={({ item }) => (
          <CardPedido pedido={item} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
  },

  lista: {
    paddingBottom: 40,
  },

  vazio: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 60,
    lineHeight: 26,
  },
});