
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import { ShieldAlert } from 'lucide-react-native';

export default function SecurityScreen({ navigation }) {
  const handleKADES = () => {
    Alert.alert(
      "Yönlendiriliyor",
      "KADES uygulamasına yönlendiriliyorsun.\nEğer uygulama telefonunda yüklü değilse Store'a yönlendirileceksin.",
      [{ text: "Tamam" }]
    );
  };

  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <ShieldAlert size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
          <Text style={styles.headerTitle}>Güvenlik</Text>
        </View>

        <View style={styles.content}>
          <GlassCard style={styles.alertCard}>
            <Text style={styles.alertText}>
              Hangi konuda güvenlik desteği almak istersin?
            </Text>

            <TouchableOpacity style={styles.actionButton} onPress={() => { }}>
              <Text style={styles.actionButtonText}>Kendimle İlgili</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => { }}>
              <Text style={styles.actionButtonText}>Başkası İle İlgili</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionButton, styles.kadesButton]} onPress={handleKADES}>
              <Text style={styles.actionButtonText}>KADES</Text>
            </TouchableOpacity>
          </GlassCard>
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
    justifyContent: 'center',
    padding: 20,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  alertCard: {
    padding: 30,
    alignItems: 'center',
    borderRadius: 24,
  },
  alertText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  actionButton: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },
  kadesButton: {
    backgroundColor: '#E53935', // Red color for emergency/KADES
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
