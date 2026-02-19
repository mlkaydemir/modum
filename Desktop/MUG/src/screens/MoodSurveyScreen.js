import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, Heart, MessageCircle, AlertCircle, Maximize2, Search, RotateCcw } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

const MOODS = [
  { id: 1, emoji: '😊', label: 'Neşeliyim' },
  { id: 2, emoji: '😞', label: 'Üzgünüm' },
  { id: 3, emoji: '😟', label: 'Kaygılıyım' },
  { id: 4, emoji: '🤩', label: 'Coşkuluyum' },
  { id: 5, emoji: '😡', label: 'Kızgınım' },
  { id: 6, emoji: '😮', label: 'Şaşkınım' },
  { id: 7, emoji: '🤢', label: 'Tiksiniyorum' },
  { id: 8, emoji: '🙈', label: 'Utanıyorum' },
  { id: 9, emoji: '😱', label: 'Korkuyorum' },
];

export default function MoodSurveyScreen({ navigation }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [evaluation, setEvaluation] = useState('');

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
          {/* Header Text */}
          <Text style={styles.headerText}>
            Duygularınızı emoji ile ifade edebileceğiniz bölümümüz...
          </Text>
          <Text style={styles.greeting}>Heyyy!</Text>
          <Text style={styles.question}>Bugün nasılsın?</Text>

          {/* Mood Grid */}
          <View style={styles.moodGrid}>
            {MOODS.map((mood) => (
              <TouchableOpacity
                key={mood.id}
                style={[
                  styles.moodCard,
                  selectedMood === mood.id && styles.moodCardSelected,
                ]}
                onPress={() => setSelectedMood(mood.id)}
                activeOpacity={0.7}
              >
                <GlassCard style={styles.moodCardInner}>
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text style={styles.moodLabel}>{mood.label}</Text>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          {/* Evaluation Input */}
          <GlassCard style={styles.evaluationCard}>
            <TextInput
              style={styles.evaluationInput}
              placeholder="İyi misin? Değerlendirelim mi?"
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              value={evaluation}
              onChangeText={setEvaluation}
              multiline
            />
          </GlassCard>

          {/* Bottom Navigation */}
          <View style={styles.bottomNav}>
            <TouchableOpacity style={styles.navItem}>
              <Home size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <Heart size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <AlertCircle size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <MessageCircle size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navItem}>
              <RotateCcw size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* FABs */}
          <View style={styles.fabContainer}>
            <TouchableOpacity style={styles.fab}>
              <Maximize2 size={20} color="#000000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.fabDiscover}>
              <Text style={styles.fabDiscoverText}>Keşfet</Text>
              <Search size={18} color="#FFFFFF" />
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
    paddingTop: 10,
    paddingBottom: 100,
  },
  headerText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'System',
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
    fontFamily: 'System',
  },
  question: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'System',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  moodCard: {
    width: '31%',
    marginBottom: 15,
  },
  moodCardSelected: {
    opacity: 1,
  },
  moodCardInner: {
    alignItems: 'center',
    padding: 15,
    minHeight: 100,
    justifyContent: 'center',
  },
  moodEmoji: {
    fontSize: 36,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
    fontFamily: 'System',
  },
  evaluationCard: {
    padding: 20,
    marginBottom: 20,
  },
  evaluationInput: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'System',
    minHeight: 50,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
  },
  navItem: {
    padding: 5,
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
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fabDiscover: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  fabDiscoverText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
});
