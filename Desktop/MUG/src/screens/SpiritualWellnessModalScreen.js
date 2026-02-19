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

export default function SpiritualWellnessModalScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <GlassCard style={styles.modalCard}>
            <Text style={styles.modalText}>
              Bu anketin sonunda 5 farklı sonuç alacaksın.
            </Text>
            <TouchableOpacity
              style={styles.okButton}
              onPress={() => navigation.navigate('SpiritualWellnessCategories')}
            >
              <LinearGradient
                colors={['#4ECDC4', '#FF6B9D']}
                style={styles.okButtonGradient}
              >
                <Text style={styles.okButtonText}>Tamam</Text>
              </LinearGradient>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    padding: 30,
    width: '100%',
    maxWidth: 400,
  },
  modalText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 26,
    fontFamily: 'System',
  },
  okButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  okButtonGradient: {
    padding: 18,
    alignItems: 'center',
  },
  okButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
});
