import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>My Profile</Text>
      
      <View style={styles.profileCard}>
        <Text style={styles.profileName}>Alex Delivery Learner</Text>
        <Text style={styles.profileEmail}>alex@learningexpo.com</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={() => router.replace('/(auth)')}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: 60, paddingHorizontal: 16 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  profileCard: { backgroundColor: '#F9F9F9', padding: 20, borderRadius: 16, marginBottom: 24 },
  profileName: { fontSize: 18, fontWeight: 'bold', color: '#1C1C1E' },
  profileEmail: { fontSize: 14, color: '#8E8E93', marginTop: 4 },
  logoutButton: { borderColor: '#FF3B30', borderWidth: 1, padding: 16, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#FF3B30', fontSize: 16, fontWeight: 'bold' }
});