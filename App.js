import { useEffect } from 'react';
import Navigation from './navigation/Navigation';
import { CarrinhoProvider } from './context/CarrinhoContext';
import { UsuarioProvider } from './context/UsuarioContext';
import { PedidosProvider } from './context/PedidosContext';
import { ThemeProvider } from './context/ThemeContext';
import { solicitarPermissaoNotificacao } from './services/notificacoes';

export default function App() {
  useEffect(() => {
    solicitarPermissaoNotificacao();
  }, []);

  return (
    <ThemeProvider>
      <UsuarioProvider>
        <CarrinhoProvider>
          <PedidosProvider>
            <Navigation />
          </PedidosProvider>
        </CarrinhoProvider>
      </UsuarioProvider>
    </ThemeProvider>
  );
}