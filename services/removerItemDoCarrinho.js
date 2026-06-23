export function removerItemDoCarrinho(carrinho, id) {
  return carrinho.filter((item) => item.id !== id);
}