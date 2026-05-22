import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Order History</Text>
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No past orders found.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: 60, paddingHorizontal: 16 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#8E8E93', fontSize: 16 }
});