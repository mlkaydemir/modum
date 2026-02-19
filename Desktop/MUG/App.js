import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import LoginScreen from './src/screens/LoginScreen';
import MainMenuScreen from './src/screens/MainMenuScreen';
import SurveyScreen from './src/screens/SurveyScreen';
import StressManagementScreen from './src/screens/StressManagementScreen';
import PhysicalWellnessScreen from './src/screens/PhysicalWellnessScreen';
import StressReductionScreen from './src/screens/StressReductionScreen';
import SecurityScreen from './src/screens/SecurityScreen';
import DetailedSurveyScreen from './src/screens/DetailedSurveyScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import ChatScreen from './src/screens/ChatScreen';
import FormScreen from './src/screens/FormScreen';
import EvaluateScreen from './src/screens/EvaluateScreen';
import SpiritualWellnessModalScreen from './src/screens/SpiritualWellnessModalScreen';
import SpiritualWellnessCategoriesScreen from './src/screens/SpiritualWellnessCategoriesScreen';
import MoodSurveyScreen from './src/screens/MoodSurveyScreen';
import MoodEvaluationScreen from './src/screens/MoodEvaluationScreen';
import ComplaintScreen from './src/screens/ComplaintScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  console.log('App is rendering');
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainMenu" component={MainMenuScreen} />
        <Stack.Screen name="Survey" component={SurveyScreen} />
        <Stack.Screen name="StressManagement" component={StressManagementScreen} />
        <Stack.Screen name="PhysicalWellness" component={PhysicalWellnessScreen} />
        <Stack.Screen name="StressReduction" component={StressReductionScreen} />
        <Stack.Screen name="Security" component={SecurityScreen} />
        <Stack.Screen name="DetailedSurvey" component={DetailedSurveyScreen} />
        <Stack.Screen name="Results" component={ResultsScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Form" component={FormScreen} />
        <Stack.Screen name="Evaluate" component={EvaluateScreen} />
        <Stack.Screen name="SpiritualWellness" component={SpiritualWellnessModalScreen} />
        <Stack.Screen name="SpiritualWellnessCategories" component={SpiritualWellnessCategoriesScreen} />
        <Stack.Screen name="MoodSurvey" component={MoodSurveyScreen} />
        <Stack.Screen name="MoodEvaluation" component={MoodEvaluationScreen} />
        <Stack.Screen name="Complaint" component={ComplaintScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
