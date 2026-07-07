import React, { useEffect } from "react";
import { View, Text, StyleSheet } from 'react-native';

export default function Splash({ navigation }: any) {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Splash_screen');
    }, 3000);
    return () => {
      clearTimeout(timer);
    };
  }, [navigation]);

  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeText}>
        GO<Text style={{ color: '#99DAB3', fontSize: 64, fontFamily: 'Poppins-Regular' }}>GREEN</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#447055',
    fontFamily: 'Poppins-Regular'
  },

  homeText: {
    fontSize: 64,
  }
})