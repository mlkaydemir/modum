import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, ArrowLeft, Maximize2, Search } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

export default function FormScreen({ navigation }) {
  const [height, setHeight] = useState('');
  const [answer, setAnswer] = useState('');

  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.homeButton}>
              <Home size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Input Cards */}
          <GlassCard style={styles.inputCard}>
            <Text style={styles.inputLabel}>
              Boyunuz (Lütfen cm cinsinden belirtiniz. 180,165 vs...)
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Lütfen bir cevap yaz"
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              value={height}
              onChangeText={setHeight}
              keyboardType="numeric"
            />
          </GlassCard>

          <GlassCard style={styles.inputCard}>
            <TextInput
              style={styles.input}
              placeholder="Lütfen bir cevap yaz"
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              value={answer}
              onChangeText={setAnswer}
              multiline
            />
          </GlassCard>

          {/* Bottom Buttons */}
          <View style={styles.bottomButtons}>
            <TouchableOpacity style={styles.previousButton}>
              <ArrowLeft size={20} color="#FFFFFF" />
              <Text style={styles.previousButtonText}>Önceki</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.discoverButton}>
              <Text style={styles.discoverButtonText}>Keşfet</Text>
              <Search size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Floating Action Button */}
          <View style={styles.fabContainer}>
            <TouchableOpacity style={styles.fab}>
              <Maximize2 size={20} color="#000000" />
            </TouchableOpacity>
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
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  homeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputCard: {
    padding: 20,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 15,
    fontFamily: 'System',
  },
  input: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'System',
    minHeight: 50,
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  previousButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 157, 0.8)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  previousButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
  discoverButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(78, 205, 196, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  discoverButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
  fabContainer: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    alignItems: 'center',
  },
  fab: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
