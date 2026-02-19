import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';

export default function LoginScreen({ navigation }) {
    const [studentNo, setStudentNo] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('Erkek');

    const handleLogin = () => {
        navigation.navigate('MainMenu');
    };

    return (
        <LinearGradient
            colors={['#6A1B9A', '#1E88E5']}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.content}>
                            <Text style={styles.title}>MODUM</Text>

                            {/* Student No Input */}
                            <GlassCard style={styles.inputCard}>
                                <Text style={styles.inputLabel}>Öğrenci No</Text>
                                <TextInput
                                    style={styles.input}
                                    value={studentNo}
                                    onChangeText={setStudentNo}
                                    keyboardType="numeric"
                                    placeholder="211001..."
                                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                                />
                            </GlassCard>

                            {/* Age Input */}
                            <GlassCard style={styles.inputCard}>
                                <Text style={styles.inputLabel}>Yaş</Text>
                                <TextInput
                                    style={styles.input}
                                    value={age}
                                    onChangeText={setAge}
                                    keyboardType="numeric"
                                    placeholder="Örn: 20"
                                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                                />
                            </GlassCard>

                            {/* Gender Picker */}
                            <GlassCard style={styles.inputCard}>
                                <Text style={styles.inputLabel}>Cinsiyet</Text>
                                <View style={styles.genderContainer}>
                                    <TouchableOpacity
                                        style={[
                                            styles.genderOption,
                                            gender === 'Erkek' && styles.genderOptionActive,
                                        ]}
                                        onPress={() => setGender('Erkek')}
                                    >
                                        <Text style={[
                                            styles.genderText,
                                            gender === 'Erkek' && styles.genderTextActive
                                        ]}>Erkek</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[
                                            styles.genderOption,
                                            gender === 'Kadın' && styles.genderOptionActive,
                                        ]}
                                        onPress={() => setGender('Kadın')}
                                    >
                                        <Text style={[
                                            styles.genderText,
                                            gender === 'Kadın' && styles.genderTextActive
                                        ]}>Kadın</Text>
                                    </TouchableOpacity>
                                </View>
                            </GlassCard>

                            {/* Login Button */}
                            <TouchableOpacity
                                style={styles.loginButtonWrapper}
                                onPress={handleLogin}
                            >
                                <LinearGradient
                                    colors={['#4ECDC4', '#556270']}
                                    style={styles.loginButton}
                                >
                                    <Text style={styles.loginButtonText}>GİRİŞ</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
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
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    content: {
        width: '100%',
        alignItems: 'center',
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 50,
        letterSpacing: 2,
    },
    inputCard: {
        width: '100%',
        padding: 20,
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 8,
        opacity: 0.9,
    },
    input: {
        fontSize: 18,
        color: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.3)',
        paddingVertical: 8,
    },
    genderContainer: {
        flexDirection: 'row',
        marginTop: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        borderRadius: 12,
        padding: 4,
    },
    genderOption: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    genderOptionActive: {
        backgroundColor: '#FFFFFF',
    },
    genderText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    genderTextActive: {
        color: '#6A1B9A',
        fontWeight: 'bold',
    },
    loginButtonWrapper: {
        width: '100%',
        marginTop: 20,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    loginButton: {
        paddingVertical: 18,
        alignItems: 'center',
    },
    loginButtonText: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: 'bold',
        letterSpacing: 1,
    },
});
