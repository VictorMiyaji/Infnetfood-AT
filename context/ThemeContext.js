import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [temaEscuro, setTemaEscuro] = useState(false);

  useEffect(() => {
    carregarTema();
  }, []);

  async function carregarTema() {
    try {
      const temaSalvo = await AsyncStorage.getItem('temaEscuro');

      if (temaSalvo !== null) {
        setTemaEscuro(JSON.parse(temaSalvo));
      }
    } catch (erro) {
      console.log(erro);
    }
  }

  async function alternarTema() {
    try {
      const novoTema = !temaEscuro;

      setTemaEscuro(novoTema);

      await AsyncStorage.setItem(
        'temaEscuro',
        JSON.stringify(novoTema)
      );
    } catch (erro) {
      console.log(erro);
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        temaEscuro,
        alternarTema,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}