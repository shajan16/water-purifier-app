
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { signOut } from 'firebase/auth';

import { auth } from '../services/firebase';

export default function HomeScreen({ navigation }) {

  const logout = async () => {
    try {
      await signOut(auth);
      navigation.replace('Welcome');
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>AquaPure</Text>

      <Text style={styles.title}>
        Welcome to AquaPure!
      </Text>

      <Text style={styles.subtitle}>
        Your pure water shopping experience starts here.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={logout}
      >
        <Text style={styles.buttonText}>
          Logout
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
  onPress={() => navigation.navigate('ServiceBooking')}
  style={{
    backgroundColor: '#087E8B',
    padding: 15,
    borderRadius: 10,
    margin: 15,
  }}
>
  <Text style={{ color: 'white', textAlign: 'center' }}>
    Book Water Purifier Service
  </Text>
</TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backgroundColor: '#F0F9FF'
  },
  logo: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#0284C7'
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#0F172A'
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 10,
    color: '#64748B'
  },
  button: {
    backgroundColor: '#0284C7',
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    width: '100%',
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
