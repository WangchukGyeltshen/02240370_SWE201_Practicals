import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.kicker}>Responsive Screen</Text>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>
          Information blocks below use flexible sizing and can reflow for large devices.
        </Text>

        <View style={[styles.sectionGrid, isWide ? styles.sectionGridWide : null]}>
          <View style={[styles.section, isWide ? styles.sectionWide : styles.sectionFull]}>
            <Text style={styles.sectionTitle}>User Details</Text>
            <Text style={styles.sectionText}>
              Name, class group, and contact details can be presented in this adaptable block.
            </Text>
          </View>

          <View style={[styles.section, isWide ? styles.sectionWide : styles.sectionFull]}>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <Text style={styles.sectionText}>
              App preferences and settings are grouped into containers that remain readable.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },
  kicker: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 23,
  },
  sectionGrid: {
    width: '100%',
    flexDirection: 'column',
    marginBottom: 20,
  },
  sectionGridWide: {
    flexDirection: 'row',
    columnGap: 14,
  },
  section: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#ffffff',
    padding: 14,
    marginBottom: 14,
  },
  sectionWide: {
    width: '48%',
    marginBottom: 0,
  },
  sectionFull: {
    width: '100%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#0f766e',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
    minWidth: 140,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
