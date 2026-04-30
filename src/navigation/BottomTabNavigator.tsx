import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { CatalogoStack } from './CatalogoStack';
import { RootTabParamList } from './typesNavigation';
import { AcercaDeScreen } from '../screens/AcercaDeScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#E5E7EB',
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Catalogo"
        component={CatalogoStack}
        options={{
          tabBarLabel: 'Catálogo',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>🏷️</Text>
          ),
        }}
      />
      <Tab.Screen
        name="AcercaDe"
        component={AcercaDeScreen}
        options={{
          tabBarLabel: 'Acerca de',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>ℹ️</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};
