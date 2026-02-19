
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
import { Brain, HeartPulse, Zap, AlertCircle, Moon, Activity } from 'lucide-react-native';

export default function SpiritualWellnessCategoriesScreen({ navigation }) {
  const categories = [
    { title: 'Anksiyete\nDepresyon', icon: Brain },
    { title: 'Bağımlılık', icon: Zap },
    { title: 'Partner\nŞiddeti', icon: HeartPulse },
    { title: 'Genel\nSağlık', icon: Activity },
    { title: 'Yeme\nBozukluğu', icon: UtensilsIcon }, // Defining icon below or import
    { title: 'Uyku\nBozukluğu', icon: Moon },
    { title: 'Diğer', icon: AlertCircle },
  ];

  // Dummy icon component if Utensils not imported
  function UtensilsIcon(props) { return <Activity {...props} /> }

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
          <Text style={styles.headerTitle}>Ruhsal İyi Oluş</Text>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.question}>Hangi konuda destek almak istersin?</Text>

          <View style={styles.gridContainer}>
            {categories.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.cardWrapper}
                onPress={() => { }}
              >
                <GlassCard style={styles.card}>
                  <View style={styles.iconContainer}>
                    <item.icon size={28} color="#FFFFFF" />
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
    padding: 20,
    alignItems: 'center',
  },
  question: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 30,
    textAlign: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  cardWrapper: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50, // Circular cards
    padding: 10,
  },
  iconContainer: {
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
