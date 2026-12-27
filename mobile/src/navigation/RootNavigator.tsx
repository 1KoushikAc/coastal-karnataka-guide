// src/navigation/RootNavigator.tsx
// The single stack navigator. Add new screens here as milestones are completed.

import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Colors } from '../theme';
import type { RootStackParamList } from './types';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { TripBuilderScreen } from '../screens/TripBuilderScreen';
import { PersonalizedTourPreviewScreen } from '../screens/PersonalizedTourPreviewScreen';
import { ChooseInterestScreen } from '../screens/ChooseInterestScreen';
import { AttractionDetailScreen } from '../screens/AttractionDetailScreen';
import { ChooseTourScreen } from '../screens/ChooseTourScreen';
import { TourPreviewScreen } from '../screens/TourPreviewScreen';
import { ActiveTourScreen } from '../screens/ActiveTourScreen';
import { StopStoryScreen } from '../screens/StopStoryScreen';
import { DevLocationDiagnosticScreen } from '../screens/DevLocationDiagnosticScreen';
import { QuickHelpScreen } from '../screens/QuickHelpScreen';

function QuickHelpHeaderButton({ onPress }: { onPress: () => void }): React.JSX.Element {
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Open Quick Help"
      style={{
        paddingHorizontal: 12,
        paddingVertical: 6,
        minHeight: 34,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.surfaceCoastal,
        borderRadius: 17,
        borderWidth: 1,
        borderColor: Colors.arabianSeaBorder,
      }}
      activeOpacity={0.75}
    >
      <Text style={{ color: Colors.primary, fontSize: 12, fontWeight: '600', letterSpacing: 0.2 }}>
        Quick Help
      </Text>
    </TouchableOpacity>
  );
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerStyle: { backgroundColor: Colors.surface },
        headerTintColor: Colors.primary,
        headerTitleStyle: { fontWeight: '700', fontSize: 17, color: Colors.textPrimary },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: Colors.background },
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TripBuilder"
        component={TripBuilderScreen}
        options={({ navigation }) => ({
          title: 'Build My Own Guide',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'destination' })} />
          ),
        })}
      />
      <Stack.Screen
        name="PersonalizedTourPreview"
        component={PersonalizedTourPreviewScreen}
        options={({ navigation }) => ({
          title: 'Your Custom Itinerary',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'destination' })} />
          ),
        })}
      />
      <Stack.Screen
        name="ChooseInterest"
        component={ChooseInterestScreen}
        options={({ navigation }) => ({
          title: 'Choose Your Interest',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'destination' })} />
          ),
        })}
      />
      <Stack.Screen
        name="AttractionDetail"
        component={AttractionDetailScreen}
        options={({ navigation }) => ({
          title: 'Destination Details',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'destination' })} />
          ),
        })}
      />
      <Stack.Screen
        name="ChooseTour"
        component={ChooseTourScreen}
        options={({ navigation }) => ({
          title: 'Tours',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'destination' })} />
          ),
        })}
      />
      <Stack.Screen
        name="TourPreview"
        component={TourPreviewScreen}
        options={({ navigation }) => ({
          title: 'Tour Details',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'destination' })} />
          ),
        })}
      />
      <Stack.Screen
        name="ActiveTour"
        component={ActiveTourScreen}
        options={({ navigation }) => ({
          title: 'Active Tour',
          headerRight: () => (
            <QuickHelpHeaderButton onPress={() => navigation.navigate('QuickHelp', { source: 'active_tour' })} />
          ),
        })}
      />
      <Stack.Screen
        name="StopStory"
        component={StopStoryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="QuickHelp"
        component={QuickHelpScreen}
        options={{
          title: 'Quick Help',
        }}
      />
      {__DEV__ && (
        <Stack.Screen
          name="DevLocationDiagnostic"
          component={DevLocationDiagnosticScreen}
          options={{
            title: 'GPS Diagnostic (Dev)',
            headerStyle: { backgroundColor: Colors.devSurface },
            headerTintColor: Colors.devInk,
            headerTitleStyle: { fontWeight: '700', fontSize: 17, color: Colors.devInk },
          }}
        />
      )}
    </Stack.Navigator>
  );
}
