import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import { Brain, Bike, Smile, Shield, MessageSquare, ClipboardList, Activity } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // Subtract padding and gap

export default function MainMenuScreen({ navigation }) {
  const menuItems = [
    { title: 'Ruhsal İyi Oluş', icon: Brain, route: 'SpiritualWellness' },
    { title: 'Fiziksel\nİyi Oluş', icon: Bike, route: 'PhysicalWellness' },
    { title: 'Stres\nYönetimi', icon: Activity, route: 'StressManagement' },
    { title: 'Stres\nAzaltma', icon: Smile, route: 'StressReduction' },
    { title: 'Güvenlik', icon: Shield, route: 'Security' },
    { title: 'Anketler', icon: ClipboardList, route: 'Survey' },
  ];

  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.headerTitle}>MODUM</Text>
          <Text style={styles.subTitle}>Hoş Geldiniz</Text>

          <View style={styles.gridContainer}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.cardWrapper}
                onPress={() => navigation.navigate(item.route)}
              >
                <GlassCard style={styles.card}>
                  <View style={styles.iconContainer}>
                    <item.icon size={32} color="#FFFFFF" />
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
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
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
  },
  subTitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 30,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginBottom: 20,
  },
  card: {
    height: CARD_WIDTH, // Square cards
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
