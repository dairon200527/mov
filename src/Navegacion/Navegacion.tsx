import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Principal from '../Pages/Principal';
import Perfil from '../Pages/Perfil';

const Stack = createNativeStackNavigator();

const Navegacion = () => {
  return (
    <Stack.Navigator
      initialRouteName="Principal"
      screenOptions={{
        headerShown: false, // Oculta el header por defecto
        animation: 'slide_from_right', // Animación al cambiar de página
      }}
    >
      <Stack.Screen name="Principal" component={Principal} />
      <Stack.Screen name="Perfil" component={Perfil} />
    </Stack.Navigator>
  );
};

export default Navegacion;