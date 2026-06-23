import { createContext, useContext, useState } from 'react';

const PedidosContext = createContext();

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos] = useState([]);

  function adicionarPedido(itensDoPedido) {
    const novoPedido = {
      id: Date.now().toString(),
      numero: `#${String(pedidos.length + 1).padStart(4, '0')}`,
      data: new Date().toLocaleDateString('pt-BR'),
      status: 'Em preparo',
      itens: itensDoPedido,
    };
    setPedidos((atual) => [novoPedido, ...atual]);
  }

  return (
    <PedidosContext.Provider value={{ pedidos, adicionarPedido }}>
      {children}
    </PedidosContext.Provider>
  );
}

export function usePedidos() {
  return useContext(PedidosContext);
}