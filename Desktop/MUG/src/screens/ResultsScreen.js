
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
import { ClipboardList } from 'lucide-react-native';

export default function ResultsScreen({ navigation }) {
  // Dummy result data based on image
  const resultData = {
    surveyName: "Genel Sağlık",
    score: "4.0",
    result: "Kötü",
    date: "11/05/2023"
  };

  const answers = [
    "Kesin Katılmıyor",
    "Katılmıyor",
    "Kararsız",
    "Katılıyor",
    "Kesin Katılıyor"
  ];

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
            <ClipboardList size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
            <Text style={styles.headerTitle}>Sonuçlarım</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {/* Score Card */}
          <GlassCard style={styles.scoreCard}>
            <Text style={styles.scoreText}>Anket : {resultData.surveyName}</Text>
            <Text style={styles.scoreText}>Puan : {resultData.score}</Text>
            <Text style={styles.scoreText}>Sonuç : {resultData.result}</Text>
            <Text style={styles.scoreText}>Tarih : {resultData.date}</Text>
          </GlassCard>

          <View style={styles.progressTextContainer}>
            <Text style={styles.progressText}>1 / 28</Text>
          </View>

          {/* Question Card */}
          <GlassCard style={styles.questionCard}>
            <Text style={styles.questionText}>
              Kız/erkek arkadaşlığında ilişkinin sürdürülmesi için, tehdit bir araç olarak kullanılabilir
            </Text>

            <View style={styles.optionsContainer}>
              {answers.map((ans, index) => (
                <View key={index} style={styles.optionRow}>
                  <Text style={styles.optionText}>{ans}</Text>
                  <View style={styles.radioCircle} />
                </View>
              ))}
            </View>

            <View style={styles.navButtons}>
              <TouchableOpacity style={styles.navButton}>
                <Text style={styles.navButtonText}>{'< Önceki'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.navButton}>
                <Text style={styles.navButtonText}>{'Sonraki >'}</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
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
    padding: 20,
    alignItems: 'center',
  },
  scoreCard: {
    width: '100%',
    padding: 20,
    marginBottom: 20,
    borderRadius: 20,
  },
  scoreText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 5,
  },
  progressTextContainer: {
    marginBottom: 10,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  questionCard: {
    width: '100%',
    padding: 20,
    borderRadius: 20,
  },
  questionText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  optionsContainer: {
    width: '100%',
    marginBottom: 20,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  navButton: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  navButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  }
});
