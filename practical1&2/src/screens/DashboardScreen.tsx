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

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export default function DashboardScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.kicker}>Practical 2</Text>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>
          This layout reflows based on available width so it works on phones and tablets.
        </Text>

        <View style={[styles.cardGrid, isWide ? styles.cardGridWide : null]}>
          <View style={[styles.card, isWide ? styles.cardWide : styles.cardFull]}>
            <Text style={styles.cardTitle}>Layout</Text>
            <Text style={styles.cardText}>
              Flexbox controls spacing and alignment without fixed pixel positioning.
            </Text>
          </View>

          <View style={[styles.card, isWide ? styles.cardWide : styles.cardFull]}>
            <Text style={styles.cardTitle}>Adaptation</Text>
            <Text style={styles.cardText}>
              On wider screens cards appear side-by-side. On narrow screens they stack.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.buttonText}>Go to Profile</Text>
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
    backgroundColor: '#eef2ff',
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: '#334155',
    textAlign: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1e293b',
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
  cardGrid: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardGridWide: {
    flexDirection: 'row',
    columnGap: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    padding: 14,
    marginBottom: 14,
  },
  cardWide: {
    width: '48%',
    marginBottom: 0,
  },
  cardFull: {
    width: '100%',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    minWidth: 170,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
