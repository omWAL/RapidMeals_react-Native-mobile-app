import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const RESTAURANTS = [
  {
    id: "1",
    name: "Burger Craze",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    rating: "4.8",
    time: "15-25 min",
    tags: "Burgers • Fast Food",
  },
  {
    id: "2",
    name: "Pizza Palace",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    rating: "4.6",
    time: "20-30 min",
    tags: "Pizza • Italian",
  },
  {
    id: "3",
    name: "Sushi Zen",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",
    rating: "4.9",
    time: "25-40 min",
    tags: "Sushi • Japanese",
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Deliciously Delivered</Text>

      <FlatList
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/restaurant/${item.id}`)}
          >
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardInfo}>
              <Text style={styles.restaurantName}>{item.name}</Text>
              <Text style={styles.tags}>{item.tags}</Text>

              <View style={styles.metaRow}>
                <View style={styles.badge}>
                  <Ionicons name="star" size={14} color="#f96c00" />
                  <Text style={styles.badgeText}>{item.rating}</Text>
                </View>
                <View style={styles.badge}>
                  <Ionicons name="time" size={14} color="#666666" />
                  <Text style={styles.metaText}>{item.time}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingTop: 5},
  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    paddingHorizontal: 16,
    marginBottom: 16,
    color: "#1C1C1E",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F2F2F7",
  },
  cardImage: { width: "100%", height: 160 },
  cardInfo: { padding: 14 },
  restaurantName: { fontSize: 18, fontWeight: "bold", color: "#1C1C1E" },
  tags: { fontSize: 13, color: "#8E8E93", marginTop: 2, marginBottom: 8 },
  metaRow: { flexDirection: "row", gap: 12 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5EE",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  badgeText: { fontSize: 12, fontWeight: "bold", color: "#f96c00" },
  metaText: { fontSize: 12, color: "#666666" },
});
