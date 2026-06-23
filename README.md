# InfnetFood

Aplicativo de delivery desenvolvido em React Native utilizando Expo, como parte do Assessment da disciplina **Desenvolvimento Mobile com React Native**.

## Funcionalidades

* Login com autenticação mockada
* Listagem de categorias de refeições
* Listagem de produtos por categoria
* Tela de detalhes do produto
* Carrinho de compras
* Checkout com preenchimento de endereço
* Consulta de CEP via API ViaCEP
* Perfil do usuário
* Histórico de pedidos
* Mapa com restaurantes
* Detalhes do restaurante
* Tema claro e escuro
* Notificações locais utilizando Expo Notifications

## Tecnologias Utilizadas

* React Native
* Expo
* React Navigation
* Context API
* React Native Maps
* Expo Notifications
* ViaCEP API

## Pré-requisitos

Antes de executar o projeto, instale:

* Node.js
* npm
* Expo Go (Android ou iOS)

## Instalação

Clone o repositório:

```bash
git clone URL_DO_SEU_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd infnetfood
```

Instale as dependências:

```bash
npm install
```

## Executando o Projeto

Inicie o servidor Expo:

```bash
npm start
```

ou

```bash
expo start
```

Para executar diretamente em uma plataforma:

```bash
npm run android
```

```bash
npm run ios
```

```bash
npm run web
```

Após iniciar o Expo, escaneie o QR Code utilizando o aplicativo Expo Go.

## Usuário para Teste

Administrador:

E-mail:

```text
admin@admin.com
```

Senha:

```text
admin123
```

## APIs Utilizadas

### ViaCEP

Utilizada para preenchimento automático de endereço no checkout.

https://viacep.com.br

### Free Food Menus API

Utilizada para obtenção de itens de cardápio na tela de detalhes do restaurante.

https://github.com/sachabigou/free-food-menus-api

## Estrutura do Projeto

```text
navigation/
screens/
context/
services/
components/
dados/
assets/
```


