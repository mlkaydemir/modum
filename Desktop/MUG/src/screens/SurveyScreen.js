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

export default function SurveyScreen({ navigation }) {
  const moods = [
    { emoji: '🤩', label: 'Harika' },
    { emoji: '🙂', label: 'İyi' },
    { emoji: '😐', label: 'Normal' },
    { emoji: '😔', label: 'Üzgün' },
    { emoji: '😫', label: 'Kötü' },
  ];

  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.greeting}>Heeey!</Text>
          <Text style={styles.question}>Bugün Nasılsın?</Text>

          <View style={styles.moodContainer}>
            {moods.map((mood, index) => (
              <TouchableOpacity
                key={index}
                style={styles.moodItem}
                onPress={() => {
                  // Just stay here or go back, for now do nothing or add log
                  console.log('Selected mood:', mood.label);
                }}
              >
                <GlassCard style={styles.moodCard}>
                  <Text style={styles.emoji}>{mood.emoji}</Text>
                </GlassCard>
                <Text style={styles.moodLabel}>{mood.label}</Text>
              </TouchableOpacity>
            ))}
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  greeting: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  question: {
    fontSize: 24,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 50,
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  moodItem: {
    alignItems: 'center',
    margin: 5,
  },
  moodCard: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 35, // Circular
    marginBottom: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  emoji: {
    fontSize: 32,
  },
  moodLabel: {
    color: '#FFFFFF',
    fontWeight: '500',
    fontSize: 14,
  },
});
