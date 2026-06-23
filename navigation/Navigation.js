import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useUsuario } from '../context/UsuarioContext';

import Login from '../screens/Login';
import Produtos from '../screens/Produtos';
import Detalhes from '../screens/Detalhes';
import Carrinho from '../screens/Carrinho';
import RestauranteDetalhes from '../screens/RestauranteDetalhes';
import Checkout from '../screens/Checkout';

import BottomTabs from './TabsNavigation';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  const { usuario } = useUsuario();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!usuario ? (
          <Stack.Screen
            name="Login"
            component={Login}
          />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={BottomTabs}
            />

            <Stack.Screen
              name="Produtos"
              component={Produtos}
            />

            <Stack.Screen
              name="Detalhes"
              component={Detalhes}
            />

            <Stack.Screen
              name="Carrinho"
              component={Carrinho}
            />

            <Stack.Screen
              name="Checkout"
              component={Checkout}
            />

            <Stack.Screen
              name="RestauranteDetalhes"
              component={RestauranteDetalhes}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}