import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

export default function SettingsScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.heading}>Settings Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    marginTop: '12%',
    marginLeft: '9%'
  },

   heading: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
  },
});