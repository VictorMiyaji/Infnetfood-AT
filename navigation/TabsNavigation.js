import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Home from '../screens/Home';
import Pedidos from '../screens/pedidos/Pedidos';
import Mapa from '../screens/Mapa';
import Perfil from '../screens/Perfil';
import Configuracoes from '../screens/Configuracoes';

import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { temaEscuro } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: temaEscuro ? '#1e1e1e' : '#fff',
          borderTopColor: temaEscuro ? '#333' : '#ddd',
        },

        tabBarActiveTintColor: '#1976d2',

        tabBarInactiveTintColor: temaEscuro
          ? '#888'
          : '#666',

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = 'home';
          } else if (route.name === 'Pedidos') {
            iconName = 'receipt';
          } else if (route.name === 'Mapa') {
            iconName = 'map';
          } else if (route.name === 'Perfil') {
            iconName = 'person';
          } else if (route.name === 'Configuracoes') {
            iconName = 'settings';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={Home}
        options={{
          title: 'Home',
        }}
      />

      <Tab.Screen
        name="Pedidos"
        component={Pedidos}
      />

      <Tab.Screen
        name="Mapa"
        component={Mapa}
      />

      <Tab.Screen
        name="Perfil"
        component={Perfil}
      />

      <Tab.Screen
        name="Configuracoes"
        component={Configuracoes}
        options={{
          title: 'Config.',
        }}
      />
    </Tab.Navigator>
  );
}