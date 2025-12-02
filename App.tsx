import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Cadastro from './screens/Cadastro';
import Perfil from './screens/Perfil';

   export type RootStackParamList = {
   Cadastro: undefined;
   Perfil: { nome: string; email: string; foto?: string } | undefined;
   };

    const Stack = createNativeStackNavigator<RootStackParamList>();

    export default function App() {
     return (
     <NavigationContainer>
        <Stack.Navigator initialRouteName="Cadastro" screenOptions={{ headerTitleAlign: 'center' }}>
        <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: 'Meu Perfil - Cadastro' }} />
        <Stack.Screen name="Perfil" component={Perfil} options={{ title: 'Perfil' }} />
        </Stack.Navigator>
      </NavigationContainer>
  );
}