export async function buscarCep(cep) {
  try {
    const cepLimpo = cep.replace(/\D/g, '');

    const resposta = await fetch(
      `https://viacep.com.br/ws/${cepLimpo}/json/`
    );

    const dados = await resposta.json();

    if (dados.erro) {
      throw new Error('CEP não encontrado');
    }

    return dados;
  } catch (erro) {
    console.log(erro);
    return null;
  }
}