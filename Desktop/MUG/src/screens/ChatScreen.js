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
import { ArrowLeft, MessageCircle, Send, Camera, Home, Heart, Maximize2, Search } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';

const MESSAGES = [
  { id: 1, text: 'Selam, iyi günler.', isOutgoing: false },
  { id: 2, text: 'Kampüse otobüs gelmiyor.', isOutgoing: false },
  { id: 3, text: 'Teşekkürler, nasıl yardımcı olabiliriz?', isOutgoing: true },
  { id: 4, text: 'Ne kadarlık bir süreden bahsediyorsunuz?', isOutgoing: true },
];

export default function ChatScreen({ navigation }) {
  const [message, setMessage] = useState('');

  return (
    <LinearGradient
      colors={['#6A1B9A', '#1E88E5']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={20} color="#FFFFFF" />
            <Text style={styles.headerButtonText}>Bize Yazın</Text>
            <MessageCircle size={18} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.whatsappButton}>
            <MessageCircle size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {MESSAGES.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageBubble,
                msg.isOutgoing ? styles.outgoingMessage : styles.incomingMessage,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  msg.isOutgoing ? styles.outgoingText : styles.incomingText,
                ]}
              >
                {msg.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Message Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Mesaj yaz..."
            placeholderTextColor="rgba(0, 0, 0, 0.5)"
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={styles.inputIcon}>
            <Camera size={24} color="#666666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inputIcon}>
            <Send size={24} color="#666666" />
          </TouchableOpacity>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Home size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Heart size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MessageCircle size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Floating Discover Button */}
        <View style={styles.discoverOverlay}>
          <TouchableOpacity style={styles.discoverButton}>
            <Maximize2 size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.discoverButtonMain}>
            <Search size={20} color="#FFFFFF" />
            <Text style={styles.discoverText}>Keşfet</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 15,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(78, 205, 196, 0.8)',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
  },
  headerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
  whatsappButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#6A1B9A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messagesContent: {
    paddingVertical: 20,
    gap: 15,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 15,
    borderRadius: 20,
  },
  incomingMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomLeftRadius: 4,
  },
  outgoingMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#6A1B9A',
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 16,
    fontFamily: 'System',
  },
  incomingText: {
    color: '#333333',
  },
  outgoingText: {
    color: '#FFFFFF',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
    maxHeight: 100,
    fontFamily: 'System',
  },
  inputIcon: {
    marginLeft: 10,
    padding: 5,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(78, 205, 196, 0.8)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    padding: 10,
  },
  discoverOverlay: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    alignItems: 'center',
  },
  discoverButton: {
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
  discoverButtonMain: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  discoverText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
});
