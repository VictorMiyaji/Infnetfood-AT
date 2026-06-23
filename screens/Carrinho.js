import {  View,  Text,  FlatList,  StyleSheet,  TouchableOpacity,} from 'react-native';
import { useCarrinho } from '../context/CarrinhoContext';
import { useTheme } from '../context/ThemeContext';
import { removerItemDoCarrinho } from '../services/removerItemDoCarrinho';

export default function Carrinho({ navigation }) {
  const { carrinho, setCarrinho } = useCarrinho();
  const { temaEscuro } = useTheme();

  const total = carrinho.reduce(
    (acumulador, item) => acumulador + item.preco * item.quantidade,
    0
  );

  function removerItem(id) {
    setCarrinho((estadoAtual) => removerItemDoCarrinho(estadoAtual, id));
  }

  function confirmarPedido() {
    if (carrinho.length === 0) return;

    navigation.navigate('Checkout');
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: temaEscuro ? '#121212' : '#fff' },
      ]}
    >
      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.navigate('Home')}
      >
        <Text
          style={[
            styles.textoBotaoVoltar,
            { color: temaEscuro ? '#4da6ff' : 'blue' },
          ]}
        >
          ← Voltar
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          styles.titulo,
          { color: temaEscuro ? '#fff' : '#000' },
        ]}
      >
        Carrinho
      </Text>

      <FlatList
        data={carrinho}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={() => (
          <Text
            style={[
              styles.vazio,
              { color: temaEscuro ? '#bbb' : '#888' },
            ]}
          >
            Seu carrinho está vazio
          </Text>
        )}
        renderItem={({ item }) => (
          <View
            style={[
              styles.item,
              {
                backgroundColor: temaEscuro
                  ? '#1e1e1e'
                  : '#e8e8e8',
              },
            ]}
          >
            <View style={styles.infoItem}>
              <Text
                style={{ color: temaEscuro ? '#fff' : '#000' }}
              >
                {item.nome}
              </Text>

              <Text
                style={{ color: temaEscuro ? '#fff' : '#000' }}
              >
                Quantidade: {item.quantidade}
              </Text>

              <Text
                style={{ color: temaEscuro ? '#fff' : '#000' }}
              >
                R$ {(item.preco * item.quantidade).toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerItem(item.id)}
            >
              <Text style={styles.textoBotaoRemover}>
                Remover
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text
        style={[
          styles.total,
          { color: temaEscuro ? '#fff' : '#000' },
        ]}
      >
        Total: R$ {total.toFixed(2)}
      </Text>

      <TouchableOpacity
        style={[
          styles.botaoConfirmar,
          carrinho.length === 0 && styles.botaoDesabilitado,
        ]}
        onPress={confirmarPedido}
        disabled={carrinho.length === 0}
      >
        <Text style={styles.textoBotaoConfirmar}>
          Confirmar Pedido
        </Text>
      </TouchableOpacity>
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
    marginTop: 30,
    marginBottom: 20,
  },

  item: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  infoItem: {
    flex: 1,
  },

  botaoRemover: {
    backgroundColor: '#d9534f',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginLeft: 10,
  },

  textoBotaoRemover: {
    color: '#fff',
    fontWeight: 'bold',
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  botaoVoltar: {
    marginTop: 40,
  },

  textoBotaoVoltar: {
    fontSize: 18,
  },

  vazio: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },

  botaoConfirmar: {
    backgroundColor: '#2e7d32',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 40,
  },

  botaoDesabilitado: {
    backgroundColor: '#aaa',
  },

  textoBotaoConfirmar: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});