
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import { MessageSquare } from 'lucide-react-native';

export default function ComplaintScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <MessageSquare size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
            <Text style={styles.headerTitle}>Şikayet</Text>
          </View>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Kaydet</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.question}>Hangi kısım ile ilgili şikayetiniz var?</Text>

          <TouchableOpacity style={styles.button} onPress={() => { }}>
            <GlassCard style={styles.cardContent}>
              <Text style={styles.buttonText}>Kampüs İçi</Text>
            </GlassCard>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => { }}>
            <GlassCard style={styles.cardContent}>
              <Text style={styles.buttonText}>Kampüs Dışı</Text>
            </GlassCard>
          </TouchableOpacity>
        </View>

        {/* Bottom Navigation Bar Placeholder */}
        <GlassCard style={styles.bottomNav}>
          <View style={styles.navIcons}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navIcon}>✅</Text>
            <Text style={styles.navIcon}>💬</Text>
          </View>
        </GlassCard>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#D32F2F',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  question: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 40,
  },
  button: {
    width: '100%',
    height: 60,
    marginBottom: 20,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  buttonText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  bottomNav: {
    margin: 20,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
  },
  navIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navIcon: {
    fontSize: 24,
  }
});
