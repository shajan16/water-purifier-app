
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

export default function ServiceBookingScreen({ navigation }) {
  const [product, setProduct] = useState('');
  const [issue, setIssue] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const bookService = async () => {
    if (!product.trim() || !issue.trim() ||
        !address.trim() || !phone.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Alert.alert('Error', 'Enter a valid 10-digit phone number');
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      Alert.alert('Error', 'Please login first');
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, 'serviceRequests'), {
        userId: user.uid,
        email: user.email,
        product: product.trim(),
        issue: issue.trim(),
        address: address.trim(),
        phone: phone.trim(),
        status: 'Pending',
        createdAt: serverTimestamp(),
      });

      Alert.alert(
        'Success',
        'Your service request has been submitted!',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );

      setProduct('');
      setIssue('');
      setAddress('');
      setPhone('');
    } catch (error) {
      Alert.alert('Booking Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Book a Service</Text>

      <Text style={styles.label}>Product Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Aqua RO Purifier"
        value={product}
        onChangeText={setProduct}
      />

      <Text style={styles.label}>Describe the Problem</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe your purifier issue"
        value={issue}
        onChangeText={setIssue}
        multiline
      />

      <Text style={styles.label}>Delivery / Service Address</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter your full address"
        value={address}
        onChangeText={setAddress}
        multiline
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="10-digit mobile number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={10}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={bookService}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Submitting...' : 'Book Service'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#123456',
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 9,
    marginBottom: 18,
    fontSize: 15,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#087E8B',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
