import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import { calcularTotal } from '../../../services/calcularTotal';

const STATUS_CORES = {
  'Em preparo': '#f0a500',
  'A caminho': '#1976d2',
  'Entregue': '#2e7d32',
  'Cancelado': '#c62828',
};

export default function CardPedido({ pedido }) {
  const [expandido, setExpandido] = useState(false);
  const { temaEscuro } = useTheme();

  const corStatus = STATUS_CORES[pedido.status] || '#888';
  const total = calcularTotal(pedido.itens);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: temaEscuro ? '#1e1e1e' : '#fff',
        },
      ]}
      onPress={() => setExpandido((v) => !v)}
      activeOpacity={0.85}
    >
      <View style={styles.cardHeader}>
        <View>
          <Text
            style={[
              styles.numeroPedido,
              {
                color: temaEscuro ? '#fff' : '#000',
              },
            ]}
          >
            {pedido.numero}
          </Text>

          <Text
            style={[
              styles.dataPedido,
              {
                color: temaEscuro ? '#bbb' : '#888',
              },
            ]}
          >
            {pedido.data}
          </Text>
        </View>

        <View
          style={[
            styles.badgeStatus,
            { backgroundColor: corStatus },
          ]}
        >
          <Text style={styles.textoStatus}>
            {pedido.status}
          </Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <Text
          style={[
            styles.totalPedido,
            {
              color: temaEscuro ? '#fff' : '#000',
            },
          ]}
        >
          Total: R$ {total.toFixed(2)}
        </Text>

        <Text
          style={[
            styles.textoExpandir,
            {
              color: temaEscuro ? '#bbb' : '#888',
            },
          ]}
        >
          {expandido ? 'Ocultar ▲' : 'Ver itens ▼'}
        </Text>
      </View>

      {expandido && (
        <View
          style={[
            styles.listaItens,
            {
              borderTopColor: temaEscuro ? '#333' : '#eee',
            },
          ]}
        >
          {pedido.itens.map((item, index) => (
            <View key={index} style={styles.itemLinha}>
              <Text
                style={[
                  styles.itemNome,
                  {
                    color: temaEscuro ? '#fff' : '#333',
                  },
                ]}
              >
                {item.quantidade}× {item.nome}
              </Text>

              <Text
                style={[
                  styles.itemPreco,
                  {
                    color: temaEscuro ? '#fff' : '#333',
                  },
                ]}
              >
                R$ {(item.preco * item.quantidade).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  numeroPedido: {
    fontSize: 17,
    fontWeight: 'bold',
  },

  dataPedido: {
    fontSize: 13,
    marginTop: 2,
  },

  badgeStatus: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  textoStatus: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalPedido: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  textoExpandir: {
    fontSize: 13,
  },

  listaItens: {
    marginTop: 14,
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 6,
  },

  itemLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  itemNome: {
    fontSize: 14,
  },

  itemPreco: {
    fontSize: 14,
    fontWeight: '500',
  },
});