import { useState } from 'react';
import {  View,  Text,  StyleSheet,  FlatList,  TouchableOpacity,} from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';

import { RESTAURANTES } from '../dados/Dados';
import { useTheme } from '../context/ThemeContext';

const REGIAO_INICIAL = {
  latitude: -22.9046,
  longitude: -43.1758,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

export default function Mapa({ navigation }) {
  const [selecionado, setSelecionado] = useState(null);
  const { temaEscuro } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: temaEscuro ? '#121212' : '#fff',
        },
      ]}
    >
      <MapView
        style={styles.mapa}
        initialRegion={REGIAO_INICIAL}
      >
        {RESTAURANTES.map((r) => (
          <Marker
            key={r.id}
            coordinate={{
              latitude: r.latitude,
              longitude: r.longitude,
            }}
            pinColor={
              selecionado === r.id
                ? '#1976d2'
                : '#e53935'
            }
            onPress={() => setSelecionado(r.id)}
          >
            <Callout>
              <View style={styles.callout}>
                <Text style={styles.calloutNome}>
                  {r.nome}
                </Text>

                <Text style={styles.calloutTipo}>
                  {r.tipo}
                </Text>

                <Text style={styles.calloutNota}>
                  ⭐ {r.nota}
                </Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <View
        style={[
          styles.listaContainer,
          {
            backgroundColor: temaEscuro
              ? '#1e1e1e'
              : '#fff',
          },
        ]}
      >
        <Text
          style={[
            styles.listaTitulo,
            {
              color: temaEscuro
                ? '#fff'
                : '#333',
            },
          ]}
        >
          Restaurantes no Centro RJ
        </Text>

        <FlatList
          data={RESTAURANTES}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10,
            paddingHorizontal: 16,
            paddingBottom: 12,
          }}
          renderItem={({ item }) => {
            const ativo = selecionado === item.id;

            return (
              <TouchableOpacity
                style={[
                  styles.card,
                  {
                    backgroundColor: temaEscuro
                      ? '#2a2a2a'
                      : '#f5f5f5',
                  },
                  ativo && styles.cardAtivo,
                ]}
                onPress={() =>
                  navigation.navigate(
                    'RestauranteDetalhes',
                    { restaurante: item }
                  )
                }
              >
                <Text
                  style={[
                    styles.cardNome,
                    {
                      color: temaEscuro
                        ? '#fff'
                        : '#222',
                    },
                    ativo &&
                      styles.cardNomeAtivo,
                  ]}
                >
                  {item.nome}
                </Text>

                <Text
                  style={[
                    styles.cardTipo,
                    {
                      color: temaEscuro
                        ? '#bbb'
                        : '#777',
                    },
                  ]}
                >
                  {item.tipo}
                </Text>

                <Text
                  style={[
                    styles.cardNota,
                    {
                      color: temaEscuro
                        ? '#fff'
                        : '#000',
                    },
                  ]}
                >
                  ⭐ {item.nota}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  mapa: {
    flex: 1,
  },


  callout: {
    width: 160,
    padding: 4,
  },

  calloutNome: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  calloutTipo: {
    fontSize: 12,
    marginTop: 2,
  },

  calloutNota: {
    fontSize: 13,
    marginTop: 4,
  },

  listaContainer: {
    paddingTop: 12,
    paddingBottom: 12,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    elevation: 8,
  },

  listaTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  card: {
    borderRadius: 10,
    padding: 12,
    width: 150,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  cardAtivo: {
    backgroundColor: '#e8f0fe',
    borderColor: '#1976d2',
  },

  cardNome: {
    fontSize: 13,
    fontWeight: 'bold',
  },

  cardNomeAtivo: {
    color: '#1976d2',
  },

  cardTipo: {
    fontSize: 11,
    marginTop: 3,
  },

  cardNota: {
    fontSize: 12,
    marginTop: 6,
  },
});