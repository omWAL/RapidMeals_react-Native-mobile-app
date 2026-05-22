import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // 1. Import this
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function CheckoutScreen() {
  const handlePlaceOrder = () => {
    alert('🎉 Order Placed Successfully!');
    router.replace('/(tabs)');
  };

  return (
    // 2. Wrap the root element using edges=['bottom'] so it creates safe margins below the button
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={{ flex: 1, padding: 20 }}>
        
        {/* Delivery Location Section */}
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <View style={styles.cardBox}>
          <Ionicons name="location" size={20} color="#f96c00" style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardHeader}>Home Apartment</Text>
            <Text style={styles.cardSub}>123 Developer Lane, Suite 4B</Text>
          </View>
        </View>

        {/* Payment Selection Section */}
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.cardBox}>
          <Ionicons name="card" size={20} color="#f96c00" style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardHeader}>Visa ending in 4242</Text>
            <Text style={styles.cardSub}>Exp: 12/28</Text>
          </View>
        </View>
      </View>

      {/* Confirmation Order Button Panel - Safe and Sound! */}
      <View style={styles.orderFooter}>
        <TouchableOpacity style={styles.placeOrderButton} onPress={handlePlaceOrder}>
          <Text style={styles.placeOrderText}>Place Delivery Order • $26.48</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#8E8E93', 
    marginTop: 24, 
    marginBottom: 10, 
    textTransform: 'uppercase', 
    letterSpacing: 0.5 
  },
  cardBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFFFFF', 
    padding: 16, 
    borderRadius: 14, 
    borderWidth: 1, 
    borderColor: '#E5E5EA' 
  },
  cardHeader: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#1C1C1E' 
  },
  cardSub: { 
    fontSize: 13, 
    color: '#8E8E93', 
    marginTop: 2 
  },
  orderFooter: { 
    padding: 20, 
    backgroundColor: '#FFFFFF', 
    borderTopWidth: 1, 
    borderTopColor: '#E5E5EA',
    // Gives extra breathing space right above the system bars
    paddingBottom: 20 
  },
  placeOrderButton: { 
    backgroundColor: '#f96c00', 
    padding: 16, 
    borderRadius: 14, 
    alignItems: 'center' 
  },
  placeOrderText: { 
    color: '#FFFFFF', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});