import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  View,
  TouchableOpacity,
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
} from "react-native";
import { usePathname } from "expo-router";

import { Slot, router } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function RootLayout() {
  const pathname = usePathname();
  const hideMenu = pathname.includes("(auth)");

  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const slideAnim = useState(new Animated.Value(SCREEN_WIDTH))[0];

  useEffect(() => {
    const checkAuthSession = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsLoading(false);
    };

    checkAuthSession();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    if (!isLoggedIn) {
      router.replace("/(auth)");
    } else {
      router.replace("/(tabs)");
    }
  }, [isLoading, isLoggedIn]);

  const openDrawer = () => {
    setDrawerOpen(true);

    Animated.timing(slideAnim, {
      toValue: SCREEN_WIDTH - 260,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: SCREEN_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setDrawerOpen(false);
    });
  };

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
        }}
      >
        <ActivityIndicator size="large" color="#f96c00" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Slot />

        {!hideMenu && (
          <TouchableOpacity style={styles.menuButton} onPress={openDrawer}>
            <Ionicons name="menu" size={28} color="#fff" />
          </TouchableOpacity>
        )}

        {drawerOpen && (
          <Pressable style={styles.overlay} onPress={closeDrawer} />
        )}

        <Animated.View
          style={[
            styles.drawer,
            {
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <TouchableOpacity onPress={closeDrawer}>
            <Ionicons name="close" size={28} color="#000" />
          </TouchableOpacity>
        </Animated.View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    position: "absolute",
    top: 60,
    right: 20,
    backgroundColor: "#f96c00",
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    elevation: 10,
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.49)",
    zIndex: 998,
  },

  drawer: {
    position: "absolute",
    right: -260,
    width: 260,
    height: "100%",
    backgroundColor: "#fff",
    padding: 20,
    zIndex: 999,
    elevation: 20,
  },
});
