
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  

const fetchOrders = async () => {
  try {
    setLoading(true);

    const user = auth.currentUser;

    if (!user) {
      console.log('ERROR: User not logged in');
      return;
    }

    console.log('Current User UID:', user.uid);

    const ordersRef = collection(db, 'orders');

    // Fetch only orders belonging to this user
    const ordersQuery = query(
      ordersRef,
      where('userId', '==', user.uid)
    );

    const snapshot = await getDocs(ordersQuery);

    console.log('Orders found:', snapshot.size);

    const orderList = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    console.log('Order details:', orderList);

    setOrders(orderList);

  } catch (error) {
    console.log('FETCH ORDERS ERROR:', error.code, error.message);
  } finally {
    setLoading(false);
  }
};



  useEffect(() => {
    fetchOrders();
  }, []);

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.orderId}>
        Order ID: {item.id}
      </Text>

      <Text style={styles.status}>
        Status: {item.status}
      </Text>

      <Text style={styles.total}>
        Total: ₹{item.totalAmount}
      </Text>

      <Text style={styles.payment}>
        Payment: {item.paymentStatus}
      </Text>

      <Text style={styles.itemHeading}>Products:</Text>

      {item.items?.map((product, index) => (
        <Text key={index} style={styles.product}>
          • {product.name} × {product.quantity}
        </Text>
      ))}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#087E8B" />
        <Text>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No orders found.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F5F7FA',
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#123456',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  orderId: {
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 10,
  },
  status: {
    color: '#087E8B',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  payment: {
    color: '#555',
  },
  itemHeading: {
    fontWeight: 'bold',
    marginTop: 12,
  },
  product: {
    marginTop: 5,
    color: '#555',
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
