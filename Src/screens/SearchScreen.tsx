import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  TextInput,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
export default function SearchScreen() {

  const [search, setSearch] = useState('');

  return (
    <View style={styles.searchContainer}>

      <Icon
        name="search"
        size={22}
        color="gray"
      />

      <TextInput
        placeholder="Search here..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

    </View>
  );
}

  const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: height * 0.08,
    marginHorizontal: width * 0.06,
    paddingHorizontal: width * 0.04,
    borderRadius: width * 0.03,
    elevation: 3,
    height: height * 0.07,
  },

  searchInput: {
    flex: 1,
    marginLeft: width * 0.03,
    fontSize: width * 0.045,
  },

});
