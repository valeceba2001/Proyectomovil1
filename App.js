import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import DetailsScreen from './screens/DetailsScreen';
import { COLORS } from './theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const encabezado = {
  headerStyle: { backgroundColor: COLORS.fondo },
  headerTintColor: COLORS.acentoTexto,
  headerTitleAlign: 'center',
  headerShadowVisible: false,
};

function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...encabezado,
        tabBarActiveTintColor: COLORS.acento,
        tabBarInactiveTintColor: COLORS.inactivo,
        tabBarStyle: {
          backgroundColor: COLORS.blanco,
          height: 62,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderTopWidth: 0,
        },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'Inicio' ? 'home' : 'briefcase';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} />
      <Tab.Screen name="Proyectos" component={ProjectsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={encabezado}>
        <Stack.Screen
          name="Tabs"
          component={TabsNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detalles"
          component={DetailsScreen}
          options={{ title: 'Detalle del proyecto' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}