
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import { CloudRain, Moon } from 'lucide-react-native';

export default function StressReductionScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stres Azaltma</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.question}>Hangi konuda stresini azaltmak istersin?</Text>

          <View style={styles.row}>
            <TouchableOpacity style={styles.optionWrapper} onPress={() => {/* Navigate */ }}>
              <GlassCard style={styles.card}>
                <CloudRain size={40} color="#FFFFFF" style={{ marginBottom: 10 }} />
                <Text style={styles.cardTitle}>Stresini{'\n'}Yönet</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionWrapper} onPress={() => {/* Navigate */ }}>
              <GlassCard style={styles.card}>
                <Moon size={40} color="#FFFFFF" style={{ marginBottom: 10 }} />
                <Text style={styles.cardTitle}>İyi{'\n'}Uyku</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  question: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 60,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 20,
  },
  optionWrapper: {
    width: 140,
    height: 140,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    padding: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
