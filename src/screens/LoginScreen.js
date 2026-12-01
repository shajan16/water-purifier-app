
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

import {
  doc,
  getDoc,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

export default function LoginScreen({ route, navigation }) {

  // Get selected role from previous screen
  const role = route.params?.role || 'Customer';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    if (!email.trim() || !password) {
      Alert.alert('Error', 'Enter email and password');
      return;
    }

    try {
      setLoading(true);

      // Step 1: Firebase Authentication
      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      // Step 2: Get user details from Firestore
      const userDoc = await getDoc(
        doc(db, 'users', result.user.uid)
      );

      if (!userDoc.exists()) {
        await signOut(auth);

        Alert.alert(
          'Error',
          'User profile not found'
        );

        return;
      }

      const userData = userDoc.data();

      // Step 3: Check selected role
      if (userData.role !== role) {

        await signOut(auth);

        Alert.alert(
          'Login Error',
          `This account is not registered as ${role}.`
        );

        return;
      }

      // Step 4: Check account status
      if (role === 'Dealer') {

        if (userData.status !== 'approved') {

          await signOut(auth);

          Alert.alert(
            'Approval Pending',
            userData.status === 'rejected'
              ? 'Your dealer registration was rejected.'
              : 'Your dealer account has not been approved yet.'
          );

          return;
        }

      } else if (
        role === 'Customer' &&
        userData.status !== 'active'
      ) {

        await signOut(auth);

        Alert.alert(
          'Account Inactive',
          'Your customer account is not active.'
        );

        return;
      }

      // Step 5: Login successful
      Alert.alert(
        'Success',
        `Welcome ${userData.name || role}!`
      );

      // Pass role and user details to Products screen
      navigation.replace('Products', {
        role: userData.role,
        userId: result.user.uid,
        userName: userData.name,
      });

    } catch (error) {

      console.log('Login Error:', error.code, error.message);

      Alert.alert(
        'Login Failed',
        error.code === 'auth/invalid-credential'
          ? 'Invalid email or password.'
          : error.message
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {role} Login
      </Text>

      <Text style={styles.subtitle}>
        Welcome back to AquaPure
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.disabledButton,
        ]}
        onPress={handleLogin}
        disabled={loading}
      >

        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Login
          </Text>
        )}

      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          navigation.navigate('Register', { role })
        }
        disabled={loading}
      >
        <Text style={styles.link}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F0F9FF',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0284C7',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },

  button: {
    backgroundColor: '#0284C7',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  link: {
    color: '#0284C7',
    textAlign: 'center',
    marginTop: 25,
  },

});
