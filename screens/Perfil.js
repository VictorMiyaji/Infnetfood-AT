import {  View,  Text,  Image,  TouchableOpacity,  StyleSheet,} from 'react-native';
import { useUsuario } from '../context/UsuarioContext';
import { useTheme } from '../context/ThemeContext';

const FOTO_PADRAO =
  'https://cdn-icons-png.flaticon.com/512/12225/12225881.png';

export default function Perfil({ navigation }) {
  const { usuario, setUsuario } = useUsuario();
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

      <Text
        style={[
          styles.titulo,
          {
            color: temaEscuro ? '#fff' : '#000',
          },
        ]}
      >
        Perfil
      </Text>

      <View style={styles.fotoContainer}>
        <Image
          source={{ uri: usuario?.foto || FOTO_PADRAO }}
          style={styles.foto}
        />
      </View>

      <View style={styles.info}>
        <Text
          style={[
            styles.label,
            {
              color: temaEscuro ? '#bbb' : '#888',
            },
          ]}
        >
          Nome
        </Text>

        <Text
          style={[
            styles.valor,
            {
              color: temaEscuro ? '#fff' : '#000',
            },
          ]}
        >
          {usuario?.nome}
        </Text>

        <Text
          style={[
            styles.label,
            {
              color: temaEscuro ? '#bbb' : '#888',
            },
          ]}
        >
          E-mail
        </Text>

        <Text
          style={[
            styles.valor,
            {
              color: temaEscuro ? '#fff' : '#000',
            },
          ]}
        >
          {usuario?.email}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.botaoSair}
        onPress={() => setUsuario(null)}
      >
        <Text style={styles.textoBotaoSair}>
          Sair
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
    marginTop: 20,
    marginBottom: 30,
  },

  fotoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  info: {
    gap: 4,
  },

  label: {
    fontSize: 14,
    marginTop: 16,
  },

  valor: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  botaoSair: {
    marginTop: 30,
    backgroundColor: '#d32f2f',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  textoBotaoSair: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});