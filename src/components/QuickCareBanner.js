import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../styles/colors';

const QuickCareBanner = () => {
  return (
    <View style={styles.banner}>
      <Text style={styles.label}>QUICK CARE</Text>
      <Text style={styles.title}>Urgent Care Wait Times</Text>
      <Text style={styles.desc}>
        Nearby facility at Westside Clinic has only a 15-minute wait currently.
      </Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Directions</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  label: {
    color: '#D8CDEF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
  },
  desc: {
    color: '#E4DBF5',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 18,
  },
  button: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: colors.primary,
    fontWeight: '700',
  },
});

export default QuickCareBanner;
