import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
import { DrawerActions } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
export default function HomeScreen({ navigation }: any) {

  const handleLogout = async () => {

    try {

      await AsyncStorage.removeItem('currentUser');

      Toast.show({
        type: 'success',
        text1: 'Logged out successfully',
      });

      navigation.replace('Login');

    } catch (error) {

      console.log(error);

    }
  };


  return (

    <View style={{ flex: 1 }}>

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() =>
            navigation
              .getParent()
              ?.dispatch(DrawerActions.toggleDrawer())
          }
        >
          <Icon
            name="menu"
            size={30}
            color="#fff"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Home Screen
        </Text>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogout}
        >

          <Icon
            name="log-out-outline"
            size={26}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

      <View>

        <Text style={styles.heading}>
          Welcome to Home Screen
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  header: {
    height: height * 0.12,
    backgroundColor: '#2D6936',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.04,
    paddingTop: height * 0.03,
  },

  headerTitle: {
    color: '#fff',
    fontSize: width * 0.06,
    fontWeight: 'bold',
  },

  center: {
    marginTop: height * 0.05,
    marginLeft: width * 0.05,
  },

  heading: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
  },
    logoutBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});