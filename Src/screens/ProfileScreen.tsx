import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

interface User {
  name: string;
  email: string;
  phone: string;
  country: string;
}

export default function ProfileScreen() {

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {

      const currentUser =
        await AsyncStorage.getItem('currentUser');

      if (currentUser !== null) {
        setUser(JSON.parse(currentUser));
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.profileContainer}>

      <View style={styles.profileHeader}>
        <Text style={styles.profileHeaderText}>
          Profile
        </Text>
      </View>

      <View style={styles.imageContainer}>

        <Image
          source={{
            uri:
              'https://crystalpng.com/wp-content/uploads/2025/09/GOKU-PNG.png',
          }}
          style={styles.profileImage}
        />

      </View>

      {user ? (

        <View style={styles.detailsCard}>

          <View style={styles.detailRow}>

            <Icon
              name="call-outline"
              size={22}
              color="#6B7280"
            />

            <Text style={styles.detailLabel}>
              Phone
            </Text>

            <Text style={styles.detailValue}>
              {user.phone}
            </Text>

          </View>

          <View style={styles.detailRow}>

            <Icon
              name="mail-outline"
              size={22}
              color="#6B7280"
            />

            <Text style={styles.detailLabel}>
              Email
            </Text>

            <Text style={styles.detailValue}>
              {user.email}
            </Text>

          </View>

          <View style={styles.detailRow}>

            <Icon
              name="person-outline"
              size={22}
              color="#6B7280"
            />

            <Text style={styles.detailLabel}>
              Name
            </Text>

            <Text style={styles.detailValue}>
              {user.name}
            </Text>

          </View>

          <View style={styles.detailRow}>

            <Icon
              name="menu-outline"
              size={22}
              color="#6B7280"
            />

            <Text style={styles.detailLabel}>
              Country
            </Text>

            <View style={styles.statusBadge}>

              <Text style={styles.statusText}>
                {user.country}
              </Text>

            </View>

          </View>

        </View>

      ) : (

        <Text>No User Found</Text>

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  profileContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  profileHeader: {
    height: height * 0.1,
    backgroundColor: '#2D6936',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileHeaderText: {
    color: '#fff',
    fontSize: width * 0.065,
    fontWeight: 'bold',
  },

  imageContainer: {
    alignItems: 'center',
    marginTop: height * 0.04,
  },

  profileImage: {
    width: width * 0.35,
    height: width * 0.35,
    borderRadius: width * 0.175,
    borderWidth: width * 0.01,
    borderColor: '#2D6936',
  },

  detailsCard: {
    backgroundColor: '#fff',
    marginHorizontal: width * 0.05,
    marginTop: height * 0.03,
    borderRadius: width * 0.03,
    padding: width * 0.05,
    elevation: 4,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.03,
  },

  detailLabel: {
    marginLeft: width * 0.03,
    fontSize: width * 0.045,
    color: '#6B7280',
    width: width * 0.25,
  },

  detailValue: {
    fontSize: width * 0.047,
    color: '#111827',
    fontWeight: '500',
    flex: 1,
  },

  statusBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: width * 0.035,
    paddingVertical: height * 0.008,
    borderRadius: width * 0.05,
  },

  statusText: {
    color: '#047857',
    fontWeight: 'bold',
    fontSize: width * 0.04,
  },

  noUserText: {
    textAlign: 'center',
    marginTop: height * 0.04,
    fontSize: width * 0.05,
  },

});