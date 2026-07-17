import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../styles/colors';
import Chip from '../components/Chip';
import DoctorCard from '../components/DoctorCard';
import QuickCareBanner from '../components/QuickCareBanner';
import BottomTabBar from '../components/BottomTabBar';
import doctors from '../data/doctors.json';

const HomeScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState('inNetwork');

  // Insert the quick care banner after the third doctor, same as the design.
  const listData = [
    ...doctors.slice(0, 3),
    { id: 'banner', type: 'banner' },
    ...doctors.slice(3),
  ];

  const renderItem = ({ item }) => {
    if (item.type === 'banner') {
      return <QuickCareBanner />;
    }

    return (
      <DoctorCard
        doctor={item}
        onPress={() => navigation.navigate('AboutDoctor', { doctor: item })}
      />
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>HB</Text>
          </View>
          <Text style={styles.headerTitle}>HealthBridge</Text>
        </View>
        <Text style={styles.switchIcon}>⇄</Text>
      </View>

      <View style={styles.filterRow}>
        <Chip
          label="In-Network"
          active={activeFilter === 'inNetwork'}
          onPress={() => setActiveFilter('inNetwork')}
        />
        <Chip
          label="Nearest to Me"
          active={activeFilter === 'nearest'}
          onPress={() => setActiveFilter('nearest')}
        />
      </View>

      <View style={styles.resultRow}>
        <Text style={styles.resultText}>{doctors.length * 30} Results for Specialists</Text>
        <Text style={styles.sortText}>SORTED BY RELEVANCE</Text>
      </View>

      <FlatList
        data={listData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <BottomTabBar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  logoText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  switchIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  resultText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  sortText: {
    fontSize: 10,
    color: colors.textLight,
    fontWeight: '600',
  },
});

export default HomeScreen;
