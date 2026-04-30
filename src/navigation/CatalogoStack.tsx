import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CatalogoStackParamList } from './typesNavigation';
import { ListaScreen } from '../screens/ListaScreen';
import { DetalleScreen } from '../screens/DetalleScreen';

const Stack = createStackNavigator<CatalogoStackParamList>();

export const CatalogoStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Lista"
      screenOptions={{
        headerStyle: { backgroundColor: '#000000' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Lista"
        component={ListaScreen}
        options={{ title: '⚡ Tech UIsrael' }}
      />
      <Stack.Screen
        name="Detalle"
        component={DetalleScreen}
        options={{ title: 'Detalle' }}
      />
    </Stack.Navigator>
  );
};
