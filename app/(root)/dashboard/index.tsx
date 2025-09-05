
import { useAuth } from '@/lib/AuthContext';
import React from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-paper';

export default function Dashboard() {
  const { signOut } = useAuth();

  return (
    <View className="flex-1 items-center justify-center">
      <Button
        mode="contained"
        onPress={signOut}
        style={{ backgroundColor: '#ef4444' }}
      >
        Sign Out
      </Button>
    </View>
  );
}