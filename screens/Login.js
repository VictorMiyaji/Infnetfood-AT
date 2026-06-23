import { useState } from 'react';
import {  View,  Text,  TextInput,  TouchableOpacity,  StyleSheet, ActivityIndicator, } from 'react-native';
import { autenticarUsuario } from '../services/authUsuario';
import { useUsuario } from '../context/UsuarioContext';

export default function Login({ navigation }) {
  const { setUsuario } = useUsuario();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  function handleLogin() {
    setErro('');

    if (!email.trim() || !senha.trim()) {
      setErro('Preencha todos os campos.');
      return;
    }

    setCarregando(true);

    setTimeout(() => {
      const usuarioEncontrado = autenticarUsuario(email, senha);

      if (!usuarioEncontrado) {
        setErro('E-mail ou senha inválidos.');
        setCarregando(false);
        return;
      }

      setUsuario(usuarioEncontrado);
      setCarregando(false);
    }, 500);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        cursorColor="#FFFFFF"
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        cursorColor="#FFFFFF"
        onChangeText={setSenha}
        secureTextEntry
      />

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      <TouchableOpacity
        style={[styles.botao, carregando && styles.botaoDesabilitado]}
        onPress={handleLogin}
        disabled={carregando}
      >
        {carregando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.textoBotao}>Entrar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#121212',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    border: 'none',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    color: '#FFFFFF',
    backgroundColor: '#1E293B',
  },
  erro: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});