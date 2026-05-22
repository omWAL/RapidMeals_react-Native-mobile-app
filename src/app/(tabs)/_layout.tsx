import React, { useState, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Import this
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './index';
import SearchScreen from './search';
import OrdersScreen from './orders';
import ProfileScreen from './profile';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function TabsLayout() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleTabPress = (index: number) => {
    setActiveIndex(index);
    scrollViewRef.current?.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
  };

  const handleMomentumScrollEnd = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / SCREEN_WIDTH);
    setActiveIndex(currentIndex);
  };

  const tabs = [
    { name: 'Home', icon: 'fast-food' },
    { name: 'Search', icon: 'search' },
    { name: 'Orders', icon: 'receipt' },
    { name: 'Profile', icon: 'person' },
  ];

  return (
    // SafeAreaView forces everything to stay out of the phone's notches and native bars
    <SafeAreaView style={styles.safeContainer} edges={['bottom', 'top']}>
      <View style={styles.container}>
        
        {/* 1. Content View Area - we use flex: 1 so it shares space nicely with the tab bar */}
        <View style={styles.mainScrollWrapper}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleMomentumScrollEnd}
            bounces={false}
          >
            <View style={{ width: SCREEN_WIDTH }}><HomeScreen /></View>
            <View style={{ width: SCREEN_WIDTH }}><SearchScreen /></View>
            <View style={{ width: SCREEN_WIDTH }}><OrdersScreen /></View>
            <View style={{ width: SCREEN_WIDTH }}><ProfileScreen /></View>
          </ScrollView>
        </View>

        {/* 2. Fixed Custom Bottom Tab Bar View */}
        <View style={styles.tabBar}>
          {tabs.map((tab, index) => {
            const isActive = activeIndex === index;
            return (
              <TouchableOpacity
                key={tab.name}
                style={styles.tabItem}
                onPress={() => handleTabPress(index)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isActive ? (tab.icon as any) : (`${tab.icon}-outline` as any)}
                  size={24}
                  color={isActive ? '#f96c00' : '#8E8E93'}
                />
                <Text style={[styles.tabLabel, { color: isActive ? '#f96c00' : '#8E8E93' }]}>
                  {tab.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Matches the screen background
  },
  container: {
    flex: 1,
    flexDirection: 'column', // Stack view content over tab bar
  },
  mainScrollWrapper: {
    flex: 1, // Ensures it leaves exact space for the tab bar height
  },
  tabBar: {
    flexDirection: 'row',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#F2F2F7',
    backgroundColor: '#FFFFFF',
    paddingTop: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
});