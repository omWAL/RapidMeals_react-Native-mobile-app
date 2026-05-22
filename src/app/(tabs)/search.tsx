import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Search</Text>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#8E8E93" style={{ marginRight: 8 }} />
        <TextInput placeholder="Craving burgers, sushi, or dessert?" style={{ flex: 1, fontSize: 16 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: 60, paddingHorizontal: 16 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  searchBar: { flexDirection: 'row', backgroundColor: '#F2F2F7', padding: 14, borderRadius: 12, alignItems: 'center' }
});