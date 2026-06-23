import { useState } from 'react';
import {  View,  Text,  TouchableOpacity,  StyleSheet,} from 'react-native';
import { useCarrinho } from '../context/CarrinhoContext';
import { useTheme } from '../context/ThemeContext';
import { adicionarItemAoCarrinho } from '../services/adicionarItemAoCarrinho';

export default function Detalhes({
  route,
  navigation,
}) {
  const { setCarrinho } = useCarrinho();
  const { temaEscuro } = useTheme();

  const { produto } = route.params;

  const [quantidade, setQuantidade] = useState(1);

  function adicionarCarrinho() {
    setCarrinho((estadoAtual) =>
      adicionarItemAoCarrinho(
        estadoAtual,
        produto,
        quantidade
      )
    );

    navigation.navigate('Carrinho');
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: temaEscuro
            ? '#121212'
            : '#fff',
        },
      ]}
    >
      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text
          style={[
            styles.textoBotaoVoltar,
            {
              color: temaEscuro
                ? '#64b5f6'
                : 'blue',
            },
          ]}
        >
          ← Voltar
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          styles.nome,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        {produto.nome}
      </Text>

      <Text
        style={[
          styles.descricao,
          {
            color: temaEscuro ? '#ddd' : '#000',
          },
        ]}
      >
        {produto.descricao}
      </Text>

      <Text
        style={[
          styles.preco,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        R$ {produto.preco.toFixed(2)}
      </Text>

      <Text
        style={[
          styles.quantidade,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        Quantidade: {quantidade}
      </Text>

      <View style={styles.containerBotao}>
        <TouchableOpacity
          style={[
            styles.botao,
            {
              backgroundColor: temaEscuro
                ? '#333'
                : '#ddd',
            },
          ]}
          onPress={() =>
            setQuantidade(quantidade + 1)
          }
        >
          <Text
            style={{
              color: temaEscuro
                ? '#fff'
                : '#000',
            }}
          >
            +
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botao,
            {
              backgroundColor: temaEscuro
                ? '#333'
                : '#ddd',
            },
          ]}
          onPress={() =>
            quantidade > 1 &&
            setQuantidade(quantidade - 1)
          }
        >
          <Text
            style={{
              color: temaEscuro
                ? '#fff'
                : '#000',
            }}
          >
            -
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.carrinho}
        onPress={adicionarCarrinho}
      >
        <Text style={{ color: '#fff' }}>
          Adicionar ao Carrinho
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },

  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },

  descricao: {
    fontSize: 18,
  },

  preco: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  quantidade: {
    fontSize: 18,
  },

  containerBotao: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  botao: {
    borderRadius: 10,
    paddingHorizontal: 40,
    paddingVertical: 10,
  },

  carrinho: {
    padding: 15,
    backgroundColor: 'green',
    alignItems: 'center',
    borderRadius: 8,
  },

  botaoVoltar: {
    marginTop: 40,
    width: 70,
  },

  textoBotaoVoltar: {
    fontSize: 18,
  },
});