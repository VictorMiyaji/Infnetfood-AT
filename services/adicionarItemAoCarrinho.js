export function adicionarItemAoCarrinho(carrinho, produto, quantidade) {
  const itemExistente = carrinho.find(
    (item) => item.id === produto.id
  );

  if (itemExistente) {
    return carrinho.map((item) =>
      item.id === produto.id
        ? { ...item, quantidade: item.quantidade + quantidade }
        : item
    );
  }

  return [
    ...carrinho,
    { ...produto, quantidade },
  ];
}