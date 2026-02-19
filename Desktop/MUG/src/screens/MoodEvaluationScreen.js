import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, Heart, MessageCircle, AlertCircle, Maximize2, Search, RotateCcw } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

const MOODS = [
  { id: 1, emoji: '😊', label: 'Neşeliyim', percentage: 100 },
  { id: 2, emoji: '😞', label: 'Üzgünüm', percentage: 0 },
  { id: 3, emoji: '😟', label: 'Kaygılıyım', percentage: 0 },
  { id: 4, emoji: '😌', label: 'Huzurluyum', percentage: 0 },
  { id: 5, emoji: '😡', label: 'Kızgınım', percentage: 0 },
  { id: 6, emoji: '😮', label: 'Şaşkınım', percentage: 0 },
  { id: 7, emoji: '🤢', label: 'Tiksiniyorum', percentage: 0 },
  { id: 8, emoji: '🙈', label: 'Utanıyorum', percentage: 0 },
  { id: 9, emoji: '😱', label: 'Korkuyorum', percentage: 0 },
];

export default function MoodEvaluationScreen({ navigation }) {
  const [time, setTime] = useState({ hours: 3, minutes: 27, seconds: 32 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds += 1;
        if (seconds >= 60) {
          seconds = 0;
          minutes += 1;
        }
        if (minutes >= 60) {
          minutes = 0;
          hours += 1;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (num) => String(num).padStart(2, '0');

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
          {/* Timer */}
          <View style={styles.timerContainer}>
            <View style={styles.timerCircle}>
              <Text style={styles.timerText}>
                {formatTime(time.hours)}:{formatTime(time.minutes)}:{formatTime(time.seconds)}
              </Text>
              <View style={styles.timerArc} />
            </View>
          </View>

          {/* Mood Grid */}
          <View style={styles.moodGrid}>
            {MOODS.map((mood) => (
              <TouchableOpacity
                key={mood.id}
                style={styles.moodCard}
                activeOpacity={0.7}
              >
                <GlassCard style={[
                  styles.moodCardInner,
                  mood.percentage === 100 && styles.moodCardSelected,
                ]}>
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text style={styles.moodPercentage}>%{mood.percentage}</Text>
                  <Text style={styles.moodLabel}>{mood.label}</Text>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          {/* Evaluation Prompt */}
          <GlassCard style={styles.promptCard}>
            <Text style={styles.promptText}>Hadi modunu değerlendirelim...</Text>
          </GlassCard>

          {/* Quote Card */}
          <GlassCard style={styles.quoteCard}>
            <Text style={styles.quoteText}>
              "Mutluluk varacağımız bir istasyon değil, bir yolculuk biçimidir."
            </Text>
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
            <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
              <View style={styles.activeNavContent}>
                <Text style={styles.activeNavText}>Keşfet</Text>
                <RotateCcw size={18} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          </View>

          {/* FABs */}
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
    paddingTop: 10,
    paddingBottom: 100,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  timerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#4ECDC4',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  timerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'System',
  },
  timerArc: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#4ECDC4',
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    transform: [{ rotate: '-90deg' }],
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
  moodCardInner: {
    alignItems: 'center',
    padding: 12,
    minHeight: 110,
    justifyContent: 'center',
  },
  moodCardSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 5,
  },
  moodPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
    fontFamily: 'System',
  },
  moodLabel: {
    fontSize: 11,
    color: '#FFFFFF',
    textAlign: 'center',
    fontFamily: 'System',
  },
  promptCard: {
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  promptText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'System',
  },
  quoteCard: {
    padding: 25,
    marginBottom: 20,
  },
  quoteText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: 'System',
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
  navItemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  activeNavContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeNavText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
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
