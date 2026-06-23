import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BotaoCarrinho({ carrinho, navigation }) {
  const totalItens = carrinho.reduce(
    (acumulador, item) => acumulador + item.quantidade,
    0
  );

  return (
    <TouchableOpacity
      style={styles.botaoCarrinho}
      onPress={() => navigation.navigate('Carrinho')}
    >
      <Text style={styles.texto}>Carrinho</Text>

      {totalItens > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeTexto}>{totalItens}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botaoCarrinho: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 3,
    flexDirection: 'row',
    gap: 2,
    alignItems: 'center',
  },
  texto: {
    color: '#fff',
    fontWeight: 'bold',
  },
 badge: {
  marginLeft: 3,
  backgroundColor: 'red',
  width: 24,
  height: 24,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
},
  badgeTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
