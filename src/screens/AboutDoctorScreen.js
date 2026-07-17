import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import colors from '../styles/colors';
import Avatar from '../components/Avatar';
import Chip from '../components/Chip';
import CustomButton from '../components/CustomButton';

const AboutDoctorScreen = ({ route, navigation }) => {
  const { doctor } = route.params;

  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState(doctor.availableDays[0].times[0]);

  const selectedDay = doctor.availableDays[selectedDayIndex];

  const handleSelectDay = (index) => {
    setSelectedDayIndex(index);
    setSelectedTime(doctor.availableDays[index].times[0]);
  };

  const handleBookAppointment = () => {
    navigation.navigate('Confirmation', {
      doctor,
      selectedDay,
      selectedTime,
    });
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>HealthBridge</Text>
        <Avatar initials={doctor.initials} image={doctor.image} size={32} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.profileCard}>
          <Avatar initials={doctor.initials} image={doctor.image} size={90} />
          <Text style={styles.name}>{doctor.name}</Text>

          <View style={styles.tagRow}>
            {doctor.tags.map((tag) => (
              <View key={tag} style={styles.tagPill}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.bio}>{doctor.bio}</Text>

          <Text style={styles.sectionLabel}>ACCEPTED INSURANCE</Text>
          <View style={styles.insuranceRow}>
            {doctor.insurance.map((item) => (
              <View key={item} style={styles.insurancePill}>
                <Text style={styles.insuranceText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>
            Available Appointments{' '}
            <Text style={styles.sectionSubtitle}>Select a time to book</Text>
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {doctor.availableDays.map((day, index) => (
              <TouchableOpacity
                key={day.date}
                style={[
                  styles.dayCard,
                  selectedDayIndex === index && styles.dayCardActive,
                ]}
                onPress={() => handleSelectDay(index)}
              >
                <Text
                  style={[
                    styles.dayLabel,
                    selectedDayIndex === index && styles.dayLabelActive,
                  ]}
                >
                  {day.day}
                </Text>
                <Text
                  style={[
                    styles.dateLabel,
                    selectedDayIndex === index && styles.dayLabelActive,
                  ]}
                >
                  {day.date}
                </Text>

                {day.times.map((time) => (
                  <TouchableOpacity
                    key={time}
                    style={[
                      styles.timeSlot,
                      selectedDayIndex === index &&
                        selectedTime === time &&
                        styles.timeSlotActive,
                    ]}
                    onPress={() => {
                      setSelectedDayIndex(index);
                      setSelectedTime(time);
                    }}
                  >
                    <Text
                      style={[
                        styles.timeText,
                        selectedDayIndex === index &&
                          selectedTime === time &&
                          styles.timeTextActive,
                      ]}
                    >
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.phoneBox}>
          <Text style={styles.phoneIcon}>📞</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.phoneTitle}>Prefer to book over the phone?</Text>
            <Text style={styles.phoneDesc}>
              Call {doctor.name}'s Front Desk Directly at{' '}
              <Text style={styles.phoneNumber}>{doctor.phone}</Text>
            </Text>
            <Text style={styles.phoneHours}>Open Mon-Fri, 8:00 AM - 5:00 PM EST</Text>
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>📍 Office Location</Text>
          <Text style={styles.addressText}>{doctor.officeAddress}</Text>
          <Image
            source={require('../assets/images/map-preview.png')}
            style={styles.mapPreview}
            resizeMode="cover"
            accessibilityLabel="Map preview showing office location"
          />
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>✅ Verified Care</Text>
          <Text style={styles.verifiedLine}>⭐ {doctor.rating} / 5.0 Patient Rating</Text>
          <Text style={styles.verifiedLine}>
            👍 {doctor.recommendPercent}% Recommend {doctor.name.split(',')[0]}
          </Text>
          <Text style={styles.verifiedLine}>🕒 Low wait times (Avg {doctor.waitTime})</Text>
        </View>
      </ScrollView>

      <View style={styles.bookButtonWrapper}>
        <CustomButton title="Book Appointment" onPress={handleBookAppointment} />
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backArrow: {
    fontSize: 20,
    color: colors.primary,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  profileCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 12,
  },
  tagRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  tagPill: {
    backgroundColor: colors.chipBg,
    borderRadius: 12,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  tagText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
  },
  bio: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 14,
    lineHeight: 19,
  },
  sectionLabel: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 8,
  },
  insuranceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  insurancePill: {
    backgroundColor: colors.successBg,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  insuranceText: {
    fontSize: 11,
    color: colors.success,
    fontWeight: '700',
  },
  sectionBlock: {
    marginHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: colors.textLight,
    fontWeight: '400',
  },
  dayCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 12,
    marginRight: 10,
    width: 110,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dayCardActive: {
    borderColor: colors.primary,
  },
  dayLabel: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: '700',
  },
  dateLabel: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '700',
    marginBottom: 10,
  },
  dayLabelActive: {
    color: colors.primary,
  },
  timeSlot: {
    backgroundColor: colors.chipBg,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  timeSlotActive: {
    backgroundColor: colors.primary,
  },
  timeText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: '600',
  },
  timeTextActive: {
    color: '#fff',
  },
  phoneBox: {
    flexDirection: 'row',
    backgroundColor: colors.chipBg,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 20,
  },
  phoneIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  phoneTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  phoneDesc: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 4,
  },
  phoneNumber: {
    color: colors.primary,
    fontWeight: '700',
  },
  phoneHours: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 4,
  },
  addressText: {
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 19,
  },
  mapPreview: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginTop: 10,
  },
  verifiedLine: {
    fontSize: 13,
    color: colors.text,
    marginBottom: 8,
  },
  bookButtonWrapper: {
    padding: 16,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});

export default AboutDoctorScreen;
