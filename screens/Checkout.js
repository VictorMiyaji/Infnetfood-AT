import { useState } from 'react';
import {  View,  Text,  TextInput,  TouchableOpacity,  StyleSheet,  Alert,} from 'react-native';

import { useCarrinho } from '../context/CarrinhoContext';
import { useTheme } from '../context/ThemeContext';
import { enviarNotificacao } from '../services/notificacoes';
import { buscarCep } from '../services/buscarCep';
import { usePedidos } from '../context/PedidosContext';

export default function Checkout({ navigation }) {
  const { adicionarPedido } = usePedidos();
  const { carrinho, setCarrinho } = useCarrinho();
  const { temaEscuro } = useTheme();

  const [endereco, setEndereco] = useState({
    cep: '',
    rua: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
  });

  const [pagamento, setPagamento] = useState('');

  const [erroEndereco, setErroEndereco] = useState('');
  const [erroPagamento, setErroPagamento] = useState('');

  const cores = {
    background: temaEscuro ? '#121212' : '#fff',
    texto: temaEscuro ? '#fff' : '#000',
    input: temaEscuro ? '#1e1e1e' : '#fff',
    inputTravado: temaEscuro ? '#2a2a2a' : '#f0f0f0',
    border: temaEscuro ? '#555' : '#ccc',
    azul: temaEscuro ? '#64b5f6' : '#1976d2',
    erro: temaEscuro ? '#ff6b6b' : 'red',
  };

  async function preencherEndereco() {
    if (!endereco.cep.trim()) return;

    const dados = await buscarCep(endereco.cep);

    if (!dados) {
      setErroEndereco('CEP não encontrado.');
      return;
    }

    setErroEndereco('');

    setEndereco((estadoAtual) => ({
      ...estadoAtual,
      rua: dados.logradouro,
      bairro: dados.bairro,
      cidade: dados.localidade,
    }));
  }

  function finalizarPedido() {
    let valido = true;

    setErroEndereco('');
    setErroPagamento('');

    if (!endereco.cep.trim()) {
      setErroEndereco('Informe um CEP válido.');
      valido = false;
    }

    if (!endereco.numero.trim()) {
      setErroEndereco('Informe o número do endereço.');
      valido = false;
    }

    if (!pagamento.trim()) {
      setErroPagamento('Informe a forma de pagamento.');
      valido = false;
    }

    if (!valido) return;

    Alert.alert(
      'Confirmar Pedido',
      'Deseja realmente finalizar o pedido?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Confirmar',
          onPress: async () => {
            await enviarNotificacao(
              'Pedido Recebido',
              'Seu pedido foi recebido com sucesso!'
            );

            adicionarPedido(carrinho);

            setCarrinho([]);

            navigation.navigate('Home', {
              screen: 'Pedidos',
            });
          }
        },
      ]
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: cores.background },
      ]}
    >
      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text
          style={[
            styles.textoBotaoVoltar,
            { color: cores.azul },
          ]}
        >
          ← Voltar
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          styles.titulo,
          { color: cores.texto },
        ]}
      >
        Checkout
      </Text>

      <Text style={[styles.label, { color: cores.texto }]}>
        CEP
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: cores.input,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        placeholder="Digite o CEP"
        placeholderTextColor={temaEscuro ? '#999' : '#666'}
        keyboardType="numeric"
        value={endereco.cep}
        onChangeText={(texto) =>
          setEndereco((estadoAtual) => ({
            ...estadoAtual,
            cep: texto,
          }))
        }
        onBlur={preencherEndereco}
      />

      {erroEndereco ? (
        <Text
          style={[
            styles.erro,
            { color: cores.erro },
          ]}
        >
          {erroEndereco}
        </Text>
      ) : null}

      <Text style={[styles.label, { color: cores.texto }]}>
        Rua
      </Text>

      <TextInput
        style={[
          styles.inputTravado,
          {
            backgroundColor: cores.inputTravado,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        value={endereco.rua}
        editable={false}
      />

      <Text style={[styles.label, { color: cores.texto }]}>
        Número
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: cores.input,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        placeholder="Digite o número"
        placeholderTextColor={temaEscuro ? '#999' : '#666'}
        value={endereco.numero}
        onChangeText={(texto) =>
          setEndereco((estadoAtual) => ({
            ...estadoAtual,
            numero: texto,
          }))
        }
      />

      <Text style={[styles.label, { color: cores.texto }]}>
        Complemento
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: cores.input,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        placeholder="Apartamento, bloco, casa..."
        placeholderTextColor={temaEscuro ? '#999' : '#666'}
        value={endereco.complemento}
        onChangeText={(texto) =>
          setEndereco((estadoAtual) => ({
            ...estadoAtual,
            complemento: texto,
          }))
        }
      />

      <Text style={[styles.label, { color: cores.texto }]}>
        Bairro
      </Text>

      <TextInput
        style={[
          styles.inputTravado,
          {
            backgroundColor: cores.inputTravado,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        value={endereco.bairro}
        editable={false}
      />

      <Text style={[styles.label, { color: cores.texto }]}>
        Cidade
      </Text>

      <TextInput
        style={[
          styles.inputTravado,
          {
            backgroundColor: cores.inputTravado,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        value={endereco.cidade}
        editable={false}
      />

      <Text style={[styles.label, { color: cores.texto }]}>
        Forma de Pagamento
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: cores.input,
            color: cores.texto,
            borderColor: cores.border,
          },
        ]}
        placeholder="Pix, Cartão ou Dinheiro"
        placeholderTextColor={temaEscuro ? '#999' : '#666'}
        value={pagamento}
        onChangeText={setPagamento}
      />

      {erroPagamento ? (
        <Text
          style={[
            styles.erro,
            { color: cores.erro },
          ]}
        >
          {erroPagamento}
        </Text>
      ) : null}

      <TouchableOpacity
        style={[
          styles.botaoFinalizar,
          { backgroundColor: cores.azul },
        ]}
        onPress={finalizarPedido}
      >
        <Text style={styles.textoBotao}>
          Finalizar Pedido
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

  botaoVoltar: {
    marginTop: 40,
    marginBottom: 20,
  },

  textoBotaoVoltar: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },

  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  inputTravado: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  erro: {
    fontSize: 12,
    marginBottom: 15,
    marginLeft: 4,
  },

  botaoFinalizar: {
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});