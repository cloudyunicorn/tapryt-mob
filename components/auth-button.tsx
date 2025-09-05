import { useRouter, type RelativePathString } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-paper';
import { useAuth } from '../lib/AuthContext';

export function AuthButton() {
  const router = useRouter();
  const { session, signOut } = useAuth();

  if (session) {
    return (
      <View className="flex-row gap-2">
        <Button 
          mode="outlined" 
          onPress={() => router.push('/dashboard' as RelativePathString)}
          className="border-blue-500"
        >
          Dashboard
        </Button>
        <Button 
          mode="contained" 
          onPress={signOut}
          buttonColor="#ef4444"
        >
          Sign Out
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-row gap-2">
      <Button 
        mode="outlined" 
        onPress={() => router.push('/(auth)/login' as RelativePathString)}
        className="border-blue-500"
      >
        Sign In
      </Button>
      <Button 
        mode="contained" 
        onPress={() => router.push('/(auth)/signup' as RelativePathString)}
        buttonColor="#3b82f6"
      >
        Get Started Free
      </Button>
    </View>
  );
}