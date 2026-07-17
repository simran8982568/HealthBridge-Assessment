import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../styles/colors';

// This bottom bar is only for visual purposes to match the design.
// The assignment only requires the Search flow, so tabs are not wired
// to real navigation, "Search" is always shown as active.

const tabs = ['Timeline', 'Coverage', 'Search', 'Profile'];

const tabIcons = {
  Timeline: '🕒',
  Coverage: '🛡️',
  Search: '🔍',
  Profile: '👤',
};

const BottomTabBar = () => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = tab === 'Search';
        return (
          <View key={tab} style={styles.tabItem}>
            <View style={[styles.iconCircle, isActive && styles.iconCircleActive]}>
              <Text style={styles.icon}>{tabIcons[tab]}</Text>
            </View>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
  },
  tabItem: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleActive: {
    backgroundColor: colors.chipBg,
  },
  icon: {
    fontSize: 14,
  },
  tabLabel: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 2,
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
});

export default BottomTabBar;
