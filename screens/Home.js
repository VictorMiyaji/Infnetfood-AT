import {  View,  Text,  FlatList,  TouchableOpacity,  StyleSheet,} from 'react-native';
import { buscarCategorias } from '../services/buscarCategorias';
import BotaoCarrinho from '../components/BotaoCarrinho';
import { useCarrinho } from '../context/CarrinhoContext';
import { useTheme } from '../context/ThemeContext';

export default function Home({ navigation }) {
  const { carrinho } = useCarrinho();
  const { temaEscuro } = useTheme();

  const categorias = buscarCategorias();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: temaEscuro ? '#121212' : '#fff',
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.titulo,
            {
              color: temaEscuro ? '#fff' : '#000',
            },
          ]}
        >
          Categorias
        </Text>

        <BotaoCarrinho
          carrinho={carrinho}
          navigation={navigation}
        />
      </View>

      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              {
                backgroundColor: temaEscuro
                  ? '#1e1e1e'
                  : '#e8e8e8',
              },
            ]}
            onPress={() =>
              navigation.navigate('Produtos', {
                categoria: item.nome,
              })
            }
          >
            <Text
              style={[
                styles.nome,
                {
                  color: temaEscuro ? '#fff' : '#000',
                },
              ]}
            >
              {item.nome}
            </Text>
          </TouchableOpacity>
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

  header: {
    marginTop: 50,
    marginBottom: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  card: {
    padding: 20,
    borderRadius: 8,
    marginBottom: 10,
  },

  nome: {
    fontSize: 18,
  },
});