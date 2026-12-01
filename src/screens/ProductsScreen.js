
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import products from '../data/products';

export default function ProductsScreen({ route, navigation }) {

  const role = route.params?.role || 'Customer';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    ...new Set(products.map((item) => item.category)),
  ];

  // Search and category filtering
  const filteredProducts = products.filter((item) => {

    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Product card
  const renderProduct = ({ item }) => {

    const price =
      role === 'Dealer'
        ? item.dealerPrice
        : item.price;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate('ProductDetails', {
            product: item,
            role,
          })
        }
      >

        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          ₹{price ?? 'Price unavailable'}
        </Text>

        {role === 'Dealer' && (
          <Text style={styles.dealer}>
            Wholesale Dealer Price
          </Text>
        )}

      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <View style={styles.titleContainer}>
          <Text style={styles.heading}>
            AquaPure
          </Text>

          <Text style={styles.role}>
            {role} Products
          </Text>
        </View>

        <View style={styles.headerButtons}>

          <TouchableOpacity
            style={styles.serviceButton}
            onPress={() => navigation.navigate('ServiceBooking')}
          >
            <Text style={styles.buttonText}>Book Service</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartText}>
              🛒 Cart
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.ordersButton}
            onPress={() => navigation.navigate('OrderHistory')}
          >
            <Text style={styles.cartText}>
              Orders
            </Text>
          </TouchableOpacity>

        </View>

      </View>

      {/* Search */}
      <TextInput
        style={styles.search}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesList}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.category,
              category === item && styles.activeCategory,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.activeText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No products found.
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

  header: {
    flexDirection: 'column',
    alignItems: 'stretch',
    marginBottom: 18,
  },

  titleContainer: {
    marginBottom: 12,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#123456',
  },

  role: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },

  headerButtons: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },

  cartButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#087E8B',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 8,
  },

  ordersButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#123456',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 8,
  },

  serviceButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 8,
  },

buttonText: {
  color: '#fff',
  fontWeight: 'bold',
},

  cartText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },

  search: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  category: {
    height: 44,
    paddingHorizontal: 14,
    backgroundColor: 'white',
    borderRadius: 50,
    marginRight: 8,
    marginBottom:15,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  categoriesList: {
    height: 70,
    marginBottom: 15,
  },

  categoriesContent: {
    height: 56,
    alignItems: 'center',
    paddingRight: 8,
  },

  activeCategory: {
    backgroundColor: '#087E8B',
  },

  categoryText: {
    color: '#333',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    includeFontPadding: false,
  },

  activeText: {
    color: 'white',
    fontWeight: 'bold',
  },

  row: {
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
  },

  image: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
  },

  name: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },

  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#087E8B',
    marginTop: 5,
  },

  dealer: {
    fontSize: 11,
    color: 'green',
    marginTop: 4,
    fontWeight: 'bold',
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
  },

});
