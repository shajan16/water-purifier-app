
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

export default function CartScreen({ navigation }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = auth.currentUser;

  // Fetch cart items from Firebase
  const fetchCart = async () => {
    try {
      if (!user) return;

      const cartRef = collection(db, 'users', user.uid, 'cart');

      const snapshot = await getDocs(cartRef);

      const items = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      setCartItems(items);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update quantity
  const updateQuantity = async (item, change) => {
    const newQuantity = item.quantity + change;

    if (newQuantity < 1) return;

    try {
      const itemRef = doc(
        db,
        'users',
        user.uid,
        'cart',
        item.id
      );

      await updateDoc(itemRef, {
        quantity: newQuantity,
      });

      fetchCart();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  // Remove item
  const removeItem = async (itemId) => {
    try {
      await deleteDoc(
        doc(db, 'users', user.uid, 'cart', itemId)
      );

      fetchCart();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  // Calculate total
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Cart item design
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.price}>₹{item.price}</Text>

        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => updateQuantity(item, -1)}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{item.quantity}</Text>

          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => updateQuantity(item, 1)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => removeItem(item.id)}
        >
          <Text style={styles.remove}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading cart...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Cart</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Your cart is empty!
          </Text>
        }
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>
            Total: ₹{totalAmount}
          </Text>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => navigation.navigate('Checkout')}
          >
            <Text style={styles.checkoutText}>
              Proceed to Checkout
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 15,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#123456',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  image: {
    width: 100,
    height: 110,
    resizeMode: 'contain',
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 17,
    color: '#087E8B',
    marginTop: 5,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  qtyButton: {
    backgroundColor: '#087E8B',
    width: 30,
    height: 30,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    color: 'white',
    fontSize: 20,
  },
  quantity: {
    marginHorizontal: 15,
    fontSize: 16,
  },
  remove: {
    color: 'red',
    marginTop: 10,
  },
  footer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
  },
  total: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  checkoutButton: {
    backgroundColor: '#087E8B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 17,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
