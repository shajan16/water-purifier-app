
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
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

export default function CheckoutScreen({ navigation }) {
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    if (!address.trim() || !phone.trim()) {
      Alert.alert('Error', 'Please enter address and phone number');
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Alert.alert('Error', 'Enter a valid 10-digit phone number');
      return;
    }

    try {
      setLoading(true);

      const user = auth.currentUser;

      if (!user) {
        Alert.alert('Error', 'Please login first');
        return;
      }

      const cartRef = collection(
        db,
        'users',
        user.uid,
        'cart'
      );

      const cartSnapshot = await getDocs(cartRef);

      if (cartSnapshot.empty) {
        Alert.alert('Cart Empty', 'Please add products first');
        return;
      }

      const items = cartSnapshot.docs.map((item) => ({
        productId: item.id,
        ...item.data(),
      }));

      const totalAmount = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );

      // Save order in the top-level orders collection
      const orderRef = await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        customerEmail: user.email,
        items,
        address: address.trim(),
        phone: phone.trim(),
        totalAmount,
        status: 'Pending',
        paymentStatus: 'Cash on Delivery',
        createdAt: serverTimestamp(),
      });

      // Clear cart after successful order creation
      await Promise.all(
        cartSnapshot.docs.map((item) =>
          deleteDoc(
            doc(db, 'users', user.uid, 'cart', item.id)
          )
        )
      );

      Alert.alert(
        'Order Successful!',
        `Your order ID is:\n${orderRef.id}`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('OrderHistory'),
          },
        ]
      );

    } catch (error) {
      Alert.alert('Order Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Checkout</Text>

      <Text style={styles.label}>Delivery Address</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your full address"
        value={address}
        onChangeText={setAddress}
        multiline
      />

      <Text style={styles.label}>Phone Number</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter 10-digit mobile number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={10}
      />

      <Text style={styles.payment}>
        Payment Method: Cash on Delivery
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={placeOrder}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#123456',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
    minHeight: 50,
  },
  payment: {
    fontSize: 16,
    marginVertical: 20,
  },
  button: {
    backgroundColor: '#087E8B',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
