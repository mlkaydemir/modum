import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, ArrowLeft, Maximize2, Search } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

const OPTIONS = [
  { id: 1, label: 'Kesin Katılmıyor', value: 1 },
  { id: 2, label: 'Katılmıyor', value: 2 },
  { id: 3, label: 'Kararsız', value: 3 },
  { id: 4, label: 'Katılıyor', value: 4 },
  { id: 5, label: 'Kesin Katılıyor', value: 5 },
];

export default function DetailedSurveyScreen({ navigation, route }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const currentQuestion = 1;
  const totalQuestions = 28;

  const question = "Kız/erkek arkadaşlığında ilişkinin sürdürülmesi için, tehdit bir araç olarak kullanılabilir";

  const progress = (currentQuestion / totalQuestions) * 100;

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
            <View style={styles.progressHeader}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{currentQuestion} / {totalQuestions}</Text>
            </View>
          </View>

          {/* Question Card */}
          <GlassCard style={styles.questionCard}>
            <Text style={styles.questionText}>{question}</Text>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionItem,
                    selectedOption === option.value && styles.optionItemSelected,
                  ]}
                  onPress={() => setSelectedOption(option.value)}
                  activeOpacity={0.7}
                >
                  <View style={styles.radioButton}>
                    {selectedOption === option.value && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <Text style={styles.optionText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>

          {/* Bottom Buttons */}
          <View style={styles.bottomButtons}>
            <TouchableOpacity style={styles.previousButton}>
              <ArrowLeft size={20} color="#FFFFFF" />
              <Text style={styles.previousButtonText}>Önceki</Text>
            </TouchableOpacity>
          </View>

          {/* Floating Action Buttons */}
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
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  homeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  progressHeader: {
    flex: 1,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    fontFamily: 'System',
  },
  questionCard: {
    padding: 25,
    marginBottom: 30,
  },
  questionText: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 25,
    lineHeight: 26,
    fontFamily: 'System',
  },
  optionsContainer: {
    gap: 15,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionItemSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderColor: '#FFFFFF',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'System',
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
    backgroundColor: 'rgba(78, 205, 196, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  fabDiscoverText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
});
