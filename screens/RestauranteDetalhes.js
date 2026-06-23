import { useEffect, useState } from 'react';
import {  View,  Text,  Image,  StyleSheet,  ActivityIndicator,  TouchableOpacity,} from 'react-native';

import { buscarItemCardapio } from '../services/buscarItemCardapio';
import { useTheme } from '../context/ThemeContext';

export default function RestauranteDetalhes({ route, navigation }) {
  const { restaurante } = route.params;
  const { temaEscuro } = useTheme();

  const [item, setItem] = useState(null);

  useEffect(() => {
    buscarItemCardapio()
      .then((item) => setItem(item))
      .catch((erro) => console.log(erro));
  }, []);

  if (!item) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: temaEscuro ? '#121212' : '#fff',
            justifyContent: 'center',
          },
        ]}
      >
        <ActivityIndicator size="large" color="#1976d2" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: temaEscuro ? '#121212' : '#fff',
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
              color: temaEscuro ? '#64b5f6' : '#1976d2',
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
        {restaurante.nome}
      </Text>

      <Text
        style={[
          styles.endereco,
          {
            color: temaEscuro ? '#ddd' : '#000',
          },
        ]}
      >
        {restaurante.endereco}
      </Text>

      <Image
        source={{ uri: item.img }}
        style={styles.imagem}
      />

      <Text
        style={[
          styles.titulo,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        Cardápio
      </Text>

      <Text
        style={[
          styles.itemNome,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        {item.name}
      </Text>

      <Text
        style={[
          styles.itemDescricao,
          {
            color: temaEscuro ? '#bbb' : '#666',
          },
        ]}
      >
        {item.dsc}
      </Text>

      <Text
        style={[
          styles.itemPreco,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        R$ {item.price}
      </Text>

      <Text
        style={[
          styles.itemNota,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        ⭐ {item.rate}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    paddingBottom: 70,
    paddingHorizontal: 20,
  },

  nome: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  endereco: {
    marginTop: 10,
    marginBottom: 20,
  },

  imagem: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },

  titulo: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },

  itemNome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  itemDescricao: {
    fontSize: 14,
    marginTop: 5,
  },

  itemPreco: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },

  itemNota: {
    fontSize: 15,
    marginTop: 5,
  },

  botaoVoltar: {
    marginBottom: 20,
  },

  textoBotaoVoltar: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});