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
import { ArrowLeft, MessageCircle, Star, Maximize2, Search, RotateCcw } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

export default function EvaluateScreen({ navigation }) {
  const [rating, setRating] = useState(3);
  const [comment, setComment] = useState('');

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
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <ArrowLeft size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={styles.headerIcon}>
              <MessageCircle size={24} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>Değerlendir</Text>
          </View>

          {/* Question */}
          <Text style={styles.question}>Bu videoyu nasıl buldunuz?</Text>

          {/* Stars */}
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                activeOpacity={0.7}
              >
                <Star
                  size={40}
                  color={star <= rating ? '#FFD700' : 'rgba(255, 255, 255, 0.3)'}
                  fill={star <= rating ? '#FFD700' : 'transparent'}
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* Comment Input */}
          <GlassCard style={styles.commentCard}>
            <TextInput
              style={styles.commentInput}
              placeholder="Yorum yap..."
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              value={comment}
              onChangeText={setComment}
              multiline
              numberOfLines={6}
            />
          </GlassCard>

          {/* Send Button */}
          <TouchableOpacity style={styles.sendButton}>
            <LinearGradient
              colors={['#4ECDC4', '#FF6B9D']}
              style={styles.sendButtonGradient}
            >
              <Text style={styles.sendButtonText}>Gönder</Text>
            </LinearGradient>
          </TouchableOpacity>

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'System',
  },
  question: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'System',
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
    gap: 10,
  },
  commentCard: {
    padding: 20,
    marginBottom: 20,
    minHeight: 150,
  },
  commentInput: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlignVertical: 'top',
    fontFamily: 'System',
  },
  sendButton: {
    borderRadius: 25,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 20,
  },
  sendButtonGradient: {
    paddingHorizontal: 40,
    paddingVertical: 15,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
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
