
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AquaPure</Text>

      <Text style={styles.title}>
        Pure Water, Healthy Life
      </Text>

      <Text style={styles.subtitle}>
        Find the perfect water purifier
        for your home and business.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login', {
          role: 'Customer'
        })}
      >
        <Text style={styles.buttonText}>
          Continue as Customer
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.dealerButton}
        onPress={() => navigation.navigate('Login', {
          role: 'Dealer'
        })}
      >
        <Text style={styles.dealerText}>
          Continue as Dealer
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0284C7',
    marginBottom: 25
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 40
  },
  button: {
    backgroundColor: '#0284C7',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  dealerButton: {
    borderWidth: 1,
    borderColor: '#0284C7',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 15
  },
  dealerText: {
    color: '#0284C7',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
