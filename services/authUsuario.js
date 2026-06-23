import { usuarios } from '../dados/Dados';

export function autenticarUsuario(email, senha) {
  const usuarioEncontrado = usuarios.find(
    (usuario) =>
      usuario.email === email &&
      usuario.senha === senha
  );

  return usuarioEncontrado || null;
}
