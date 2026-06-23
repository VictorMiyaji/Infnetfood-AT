import { produtos } from '../dados/Dados';

export function buscarProdutos() {
  return produtos;
}

export function buscarProdutosPorCategoria(categoria) {
  return produtos.filter(
    (produto) => produto.categoria === categoria
  );
}