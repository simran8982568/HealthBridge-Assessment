import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../styles/colors';
import Avatar from './Avatar';

const DoctorCard = ({ doctor, onPress }) => {
  const isInNetwork = doctor.network === 'In-Network';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Avatar initials={doctor.initials} image={doctor.image} size={56} />

        <View style={styles.infoBlock}>
          <Text style={styles.name}>{doctor.name}</Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
        </View>

        <View
          style={[
            styles.badge,
            { backgroundColor: isInNetwork ? colors.successBg : colors.warningBg },
          ]}
        >
          <View
            style={[
              styles.dot,
              { backgroundColor: isInNetwork ? colors.success : colors.warning },
            ]}
          />
          <Text
            style={[
              styles.badgeText,
              { color: isInNetwork ? colors.success : colors.warning },
            ]}
          >
            {doctor.network}
          </Text>
        </View>
      </View>

      <View style={styles.ratingRow}>
        <Text style={styles.ratingText}>★ {doctor.rating}</Text>
        <Text style={styles.distanceText}>📍 {doctor.distance}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.slotBox}>
        <Text style={styles.slotLabel}>NEXT SLOT</Text>
        <Text style={styles.slotValue}>
          Available {doctor.nextSlotDay} at {doctor.nextSlotTime}
        </Text>
      </View>

      <TouchableOpacity onPress={onPress} style={styles.viewProfileRow}>
        <Text style={styles.viewProfileText}>View Profile & Book &gt;</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoBlock: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  specialty: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  ratingRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  ratingText: {
    fontSize: 13,
    color: colors.text,
    marginRight: 16,
  },
  distanceText: {
    fontSize: 13,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  slotBox: {
    backgroundColor: colors.chipBg,
    borderRadius: 10,
    padding: 10,
  },
  slotLabel: {
    fontSize: 10,
    color: colors.textLight,
    fontWeight: '700',
  },
  slotValue: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  viewProfileRow: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  viewProfileText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
});

export default DoctorCard;
