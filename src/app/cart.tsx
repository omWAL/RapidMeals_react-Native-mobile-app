import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function CartModal() {
  return (
    <View style={styles.modalWrapper}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.cartTitle}>Your Basket</Text>

        {/* Mock Cart List */}
        <View style={styles.cartItemRow}>
          <Text style={styles.quantity}>1x</Text>
          <Text style={styles.itemName}>Signature Double Burger</Text>
          <Text style={styles.itemPrice}>$12.99</Text>
        </View>

        <View style={styles.cartItemRow}>
          <Text style={styles.quantity}>2x</Text>
          <Text style={styles.itemName}>Crispy Truffle Fries</Text>
          <Text style={styles.itemPrice}>$11.00</Text>
        </View>

        <View style={styles.calculationBlock}>
          <View style={styles.calcLine}>
            <Text style={styles.calcLabel}>Subtotal</Text>
            <Text>$23.99</Text>
          </View>
          <View style={styles.calcLine}>
            <Text style={styles.calcLabel}>Delivery Fee</Text>
            <Text>$2.49</Text>
          </View>
          <View style={[styles.calcLine, { marginTop: 8 }]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalPrice}>$26.48</Text>
          </View>
        </View>
      </ScrollView>

      {/* Actions Bar fixed to bottom */}
      <View style={styles.footerActionContainer}>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => {
            router.dismiss(); // Closes the bottom sheet modal cleanly
            router.push("/checkout"); // Regular push stack to checkout screen
          }}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalWrapper: { flex: 1, backgroundColor: "#FFFFFF" },
  cartTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#1C1C1E",
  },
  cartItemRow: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  quantity: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#f96c00",
    marginRight: 12,
  },
  itemName: { flex: 1, fontSize: 15, color: "#1C1C1E" },
  itemPrice: { fontSize: 15, fontWeight: "500", color: "#1C1C1E" },
  calculationBlock: {
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#F2F2F7",
    paddingTop: 16,
  },
  calcLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  calcLabel: { color: "#8E8E93" },
  totalLabel: { fontSize: 16, fontWeight: "bold", color: "#1C1C1E" },
  totalPrice: { fontSize: 18, fontWeight: "bold", color: "#f96c00" },
  footerActionContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#F2F2F7",
  },
  checkoutButton: {
    backgroundColor: "#f96c00",
    padding: 16,
    marginBottom: 40,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  checkoutText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
