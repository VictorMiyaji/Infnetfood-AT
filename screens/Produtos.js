import {  View,  Text,  FlatList,  TouchableOpacity,  StyleSheet,} from 'react-native';
import { buscarProdutosPorCategoria } from '../services/buscarProdutos';
import BotaoCarrinho from '../components/BotaoCarrinho';
import { useCarrinho } from '../context/CarrinhoContext';
import { useTheme } from '../context/ThemeContext';

export default function Produtos({ route, navigation }) {
  const { carrinho } = useCarrinho();
  const { temaEscuro } = useTheme();

  const { categoria } = route.params;

  const produtosFiltrados = buscarProdutosPorCategoria(categoria);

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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >
          <Text
            style={[
              styles.textoBotaoVoltar,
              {
                color: temaEscuro ? '#64b5f6' : 'blue',
              },
            ]}
          >
            ← Voltar
          </Text>
        </TouchableOpacity>

        <BotaoCarrinho
          carrinho={carrinho}
          navigation={navigation}
        />
      </View>

      <Text
        style={[
          styles.titulo,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        {categoria}
      </Text>

      <FlatList
        data={produtosFiltrados}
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
              navigation.navigate('Detalhes', {
                produto: item,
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

            <Text
              style={{
                color: temaEscuro ? '#ddd' : '#000',
              }}
            >
              R$ {item.preco.toFixed(2)}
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
    gap: 20,
  },

  header: {
    marginTop: 50,
    marginBottom: 20,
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
    fontWeight: 'bold',
  },

  textoBotaoVoltar: {
    fontSize: 18,
  },
});