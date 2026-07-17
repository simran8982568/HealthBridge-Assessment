import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import colors from '../styles/colors';

const doctorImages = {
  'anjali-rao': require('../assets/images/dr-anjali-rao.jpg'),
  'alia-patel': require('../assets/images/dr-alia-patel.jpg'),
  'sarah-jain': require('../assets/images/dr-sarah-jain.jpg'),
  'rajesh-sharma': require('../assets/images/dr-rajesh-sharma.jpg'),
  'manish-tripathi': require('../assets/images/dr-manish-tripathi.jpg'),
};

const Avatar = ({ initials, image, size = 56 }) => {
  const source = doctorImages[image];

  if (source) {
    return (
      <View
        style={[
          styles.container,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
      >
        <Image
          source={source}
          style={[
            styles.image,
            { width: size, height: size * 1.35, top: -size * 0.12 },
          ]}
          accessibilityLabel={`Photo of ${initials}`}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={[styles.text, { fontSize: size / 2.6 }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.chipBg,
  },
  circle: {
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: colors.primary,
    fontWeight: '700',
  },
  image: {
    resizeMode: 'cover',
    position: 'absolute',
    left: 0,
  },
});

export default Avatar;
