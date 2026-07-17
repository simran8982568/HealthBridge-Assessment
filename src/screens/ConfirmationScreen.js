import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, StyleSheet } from 'react-native';
import colors from '../styles/colors';
import CustomButton from '../components/CustomButton';

const ConfirmationScreen = ({ route, navigation }) => {
  const { doctor, selectedDay, selectedTime } = route.params;

  const [syncCalendar, setSyncCalendar] = useState(true);
  const [muteSms, setMuteSms] = useState(false);

  const confirmationId = 'HB-' + Math.floor(100 + Math.random() * 900) + '-04X';

  const handleDone = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.successCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>

        <Text style={styles.title}>Booking Confirmed</Text>
        <Text style={styles.subtitle}>Your appointment has been successfully scheduled.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>PHYSICIAN</Text>
          <Text style={styles.value}>{doctor.name}</Text>
          <Text style={styles.subValue}>{doctor.specialty}</Text>

          <View style={styles.row}>
            <Text style={styles.icon}>📅</Text>
            <View>
              <Text style={styles.label}>DATE & TIME</Text>
              <Text style={styles.value}>
                {selectedDay.day} {selectedDay.date}
              </Text>
              <Text style={styles.subValue}>{selectedTime} EST</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.icon}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>LOCATION</Text>
              <Text style={styles.value}>HealthBridge Medical Center</Text>
              <Text style={styles.subValue}>{doctor.officeAddress}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Consultation Fee</Text>
            <Text style={styles.feeStrike}>₹{doctor.consultationFee.toFixed(2)}</Text>
          </View>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Insurance Coverage</Text>
            <Text style={styles.feeLabel}>- ₹{doctor.consultationFee.toFixed(2)}</Text>
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Due</Text>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.totalValue}>₹0.00</Text>
              <View style={styles.coveredPill}>
                <Text style={styles.coveredText}>FULLY COVERED</Text>
              </View>
            </View>
          </View>

          <Text style={styles.confirmationId}>CONFIRMATION ID: {confirmationId}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Automatically sync to my Google Calendar</Text>
            <Switch
              value={syncCalendar}
              onValueChange={setSyncCalendar}
              trackColor={{ true: colors.primary }}
            />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Turn off duplicate SMS alerts</Text>
            <Switch
              value={muteSms}
              onValueChange={setMuteSms}
              trackColor={{ true: colors.primary }}
            />
          </View>
        </View>

        <View style={styles.smsBox}>
          <Text style={styles.smsIcon}>💬</Text>
          <Text style={styles.smsText}>
            Send appointment receipt details to family or caregiver via text message
          </Text>
        </View>
      </ScrollView>

      <View style={styles.doneButtonWrapper}>
        <CustomButton title="Done" onPress={handleDone} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  successCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.gold,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginTop: 14,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  label: {
    fontSize: 10,
    color: colors.textLight,
    fontWeight: '700',
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  subValue: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    marginTop: 16,
  },
  icon: {
    fontSize: 16,
    marginRight: 10,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  feeLabel: {
    fontSize: 13,
    color: colors.text,
  },
  feeStrike: {
    fontSize: 13,
    color: colors.textLight,
    textDecorationLine: 'line-through',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  coveredPill: {
    backgroundColor: colors.successBg,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
  },
  coveredText: {
    fontSize: 10,
    color: colors.success,
    fontWeight: '700',
  },
  confirmationId: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 16,
    textAlign: 'center',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  toggleLabel: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
    marginRight: 10,
  },
  smsBox: {
    flexDirection: 'row',
    backgroundColor: colors.chipBg,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  smsIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  smsText: {
    flex: 1,
    fontSize: 12,
    color: colors.text,
  },
  doneButtonWrapper: {
    paddingVertical: 16,
  },
});

export default ConfirmationScreen;
