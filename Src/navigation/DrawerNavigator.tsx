import React from 'react';

import {
  Text,
  StyleSheet
} from 'react-native';

import {
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');


export default function CustomDrawerContent(props: any) {

  return (

    <DrawerContentScrollView {...props}>
      <Text style={styles.Go}>GOGREEN</Text>
      <DrawerItem
        label="Home"
        onPress={() =>
          props.navigation.navigate('Home', {
            screen: 'Home',
          })
        }
      />

      <DrawerItem
        label="Search"
        onPress={() =>
          props.navigation.navigate('Home', {
            screen: 'Search',
          })
        }
      />

      <DrawerItem
        label="Settings"
        onPress={() =>
          props.navigation.navigate('Home', {
            screen: 'Settings',
          })
        }
      />

      <DrawerItem
        label="Profile"
        onPress={() =>
          props.navigation.navigate('Home', {
            screen: 'Profile',
          })
        }
      />

    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  Go: {
    color: 'green',

    // Responsive font size using Dimensions
    fontSize: width * 0.065,

    fontWeight: 'bold',

    // Responsive margin
    margin: width * 0.04,

    // Responsive top spacing
    marginTop: height * 0.02,
  },
});