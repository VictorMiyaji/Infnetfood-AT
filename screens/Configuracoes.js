import { View, Text, Switch, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function Configuracoes() {
  const { temaEscuro, alternarTema } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: temaEscuro ? '#121212' : '#fff',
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
        Configurações
      </Text>

      <View style={styles.linha}>
        <Text
          style={{
            color: temaEscuro ? '#fff' : '#000',
            fontSize: 18,
          }}
        >
          Tema Escuro
        </Text>

        <Switch
          value={temaEscuro}
          onValueChange={alternarTema}
        />
      </View>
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
    marginBottom: 30,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});