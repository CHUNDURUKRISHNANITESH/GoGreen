import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from './Src/screens/Splash'
import Login from './Src/screens/Login'
import Splash_screen from './Src/screens/Splash_screen';
import Tabs from './Src/navigation/Tabs'
import Toast from 'react-native-toast-message';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='SignUp'>
        <Stack.Screen name="SignUp" component={Splash} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Splash_screen" component={Splash_screen} />
        <Stack.Screen name="Tabs" component={Tabs} />
      </Stack.Navigator>
      <Toast />
    </NavigationContainer>
  );
}