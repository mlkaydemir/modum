
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import { Brain, PlayCircle } from 'lucide-react-native';

export default function StressManagementScreen({ navigation }) {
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Brain size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
            <Text style={styles.headerTitle}>Stresini Yönet</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.question}>Hangi konuda destek almak istersin?</Text>

          <GlassCard style={styles.videoCard}>
            <View style={styles.youtubeContainer}>
              {/* Placeholder for YouTube Logo/Image */}
              <PlayCircle size={64} color="#FF0000" />
              <Text style={styles.youtubeText}>YouTube</Text>
            </View>
            <Text style={styles.redirectText}>
              Youtube uygulamasına yönlendiriliyorsun.
            </Text>

            <View style={styles.buttonsRow}>
              <TouchableOpacity style={styles.subButton}>
                <Text style={styles.subButtonText}>Değerlendir</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.subButton, styles.watchButton]} onPress={() => { }}>
                <Text style={styles.subButtonText}>▶ İzle</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>

          {/* Pagination dots or similar indicators at bottom */}
          <View style={styles.pagination}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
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
    marginRight: 20,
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
    marginBottom: 40,
    textAlign: 'center',
  },
  videoCard: {
    width: '100%',
    padding: 30,
    alignItems: 'center',
    borderRadius: 24,
    marginBottom: 40,
  },
  youtubeContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  youtubeText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  redirectText: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 16,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 15,
  },
  subButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  watchButton: {
    backgroundColor: '#FFFFFF',
  },
  subButtonText: {
    color: '#333333', // Dark text for light button if active
    fontWeight: 'bold',
  },
  pagination: {
    flexDirection: 'row',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
  },
});
