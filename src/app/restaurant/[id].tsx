import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const MENU_ITEMS = [
  {
    id: "m1",
    name: "Signature Double Burger",
    price: "$12.99",
    desc: "Two beef patties, cheddar cheese, secret burger sauce.",
  },
  {
    id: "m2",
    name: "Crispy Truffle Fries",
    price: "$5.50",
    desc: "Hand-cut fries tossed in real white truffle oil and sea salt.",
  },
  {
    id: "m3",
    name: "Classic Vanilla Shake",
    price: "$4.99",
    desc: "Made with fresh premium vanilla bean ice cream.",
  },
];

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams(); // Reads the '1', '2', or '3' variable from the URL

  return (
    <ScrollView style={styles.container} bounces={false}>
      {/* Hero Banner */}
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        }}
        style={styles.heroImage}
      />

      {/* Restaurant Info Panel */}
      <View style={styles.contentBlock}>
        <Text style={styles.title}>Restaurant Spot #{id}</Text>
        <Text style={styles.meta}>$$ • Burgers • 15-25 min</Text>

        <View style={styles.divider} />
        <Text style={styles.sectionHeader}>Popular Items</Text>

        {/* Menu Items Loop */}
        {MENU_ITEMS.map((item) => (
          <View key={item.id} style={styles.menuItemCard}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.desc}</Text>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => router.push("/cart")} // Triggers the bottom-up Modal view!
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  heroImage: { width: "100%", height: 220 },
  contentBlock: {
    padding: 20,
    marginTop: -20,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#1C1C1E" },
  meta: { fontSize: 14, color: "#8E8E93", marginTop: 4 },
  divider: { height: 1, backgroundColor: "#F2F2F7", marginVertical: 20 },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1C1C1E",
  },
  menuItemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  itemName: { fontSize: 16, fontWeight: "600", color: "#1C1C1E" },
  itemDesc: { fontSize: 13, color: "#8E8E93", marginTop: 4 },
  itemPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#f96c00",
    marginTop: 6,
  },
  addButton: {
    backgroundColor: "#f96c00",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
});
