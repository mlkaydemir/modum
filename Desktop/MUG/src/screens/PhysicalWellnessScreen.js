
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import { Activity, Moon, Utensils, Heart } from 'lucide-react-native';

export default function PhysicalWellnessScreen({ navigation }) {
  const options = [
    { title: 'Sağlık', icon: Heart, route: 'GeneralHealth' }, // Route might need to be defined
    { title: 'Uyku', icon: Moon, route: 'Sleep' },
    { title: 'Beslenme', icon: Utensils, route: 'Nutrition' },
    { title: 'Egzersiz', icon: Activity, route: 'Exercise' },
  ];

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
          <Text style={styles.headerTitle}>Fiziksel İyi Oluş</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.question}>Hangi konuda destek almak istersin?</Text>

          <View style={styles.gridContainer}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.optionWrapper}
                onPress={() => {
                  // Placeholder navigation or action
                  console.log('Selected:', option.title);
                }}
              >
                <GlassCard style={styles.card}>
                  <View style={styles.iconContainer}>
                    <option.icon size={32} color="#FFFFFF" />
                  </View>
                  <Text style={styles.cardTitle}>{option.title}</Text>
                </GlassCard>
              </TouchableOpacity>
            ))}

            {/* Center Logo/Text like in image if needed, or just bottom */}
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>MODUM</Text>
            </View>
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
  },
  question: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 40,
    textAlign: 'center',
  },
  gridContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  optionWrapper: {
    width: '40%',
    aspectRatio: 1,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
  },
  iconContainer: {
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  logoContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 40,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 2,
  }
});
