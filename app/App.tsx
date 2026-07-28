import React from 'react';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './HomeScreen';
import DetailScreen from './DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationIndependentTree>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Mes Notes' }} 
        />
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen as React.ComponentType<any>} 
          options={{ title: 'Détail de la note' }} 
        />
      </Stack.Navigator>
    </NavigationIndependentTree>
  );
}