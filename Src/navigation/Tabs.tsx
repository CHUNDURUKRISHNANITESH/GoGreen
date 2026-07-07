import React, { useEffect } from 'react';

import {
  BackHandler,
  ToastAndroid,
} from 'react-native';

import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabs from './BottomTabs';
import CustomDrawerContent from './DrawerNavigator';

const Drawer = createDrawerNavigator();

export default function Tabs() {
  useEffect(() => {
    let backPressed = 0;

    const backAction = () => {
      if (backPressed === 0) {
        backPressed += 1;

        ToastAndroid.show(
          'Press back again to exit',
          ToastAndroid.SHORT,
        );

        setTimeout(() => {
          backPressed = 0;
        }, 2000);

        return true;
      } else {
        BackHandler.exitApp();
        return true;
      }
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  return (

    <Drawer.Navigator
      drawerContent={(props) =>
        <CustomDrawerContent {...props} />
      }
      screenOptions={{
        headerShown: false,
      }}
    >

      <Drawer.Screen
        name="Home"
        component={BottomTabs}
      />

    </Drawer.Navigator>
  );
}
