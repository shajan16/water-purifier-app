
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import { collection, doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

export default function ProductDetailsScreen({ route, navigation }) {
  const { product, role } = route.params;

  const [quantity, setQuantity] = useState(1);

  const price = role === 'Dealer'
    ? product.dealerPrice
    : product.price;

  const addToCart = async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      Alert.alert('Error', 'Please login first');
      return;
    }

    const cartRef = doc(
      db,
      'users',
      user.uid,
      'cart',
      product.id.toString()
    );

    const cartSnapshot = await getDoc(cartRef);

    if (cartSnapshot.exists()) {
      const oldQuantity = cartSnapshot.data().quantity;

      await updateDoc(cartRef, {
        quantity: oldQuantity + quantity,
      });
    } else {
      await setDoc(cartRef, {
        productId: product.id.toString(),
        name: product.name,
        image: product.image,
        price: price,
        quantity: quantity,
        createdAt: new Date(),
      });
    }

    Alert.alert('Success', 'Product added to cart!');
  } catch (error) {
    Alert.alert('Error', error.message);
  }
};

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.details}>
        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>₹{price}</Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.quantityTitle}>Quantity</Text>

        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.total}>
          Total: ₹{price * quantity}
        </Text>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={addToCart}
        >
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  image: {
    width: '100%',
    height: 280,
    resizeMode: 'contain',
    backgroundColor: 'white',
  },
  details: {
    padding: 20,
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#123456',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#087E8B',
    marginTop: 12,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 23,
    marginTop: 15,
  },
  quantityTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 25,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  quantityButton: {
    backgroundColor: '#087E8B',
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 22,
  },
  quantity: {
    fontSize: 20,
    marginHorizontal: 25,
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
  },
  cartButton: {
    backgroundColor: '#087E8B',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  cartText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
