import React, { useState } from 'react';
import { View, useColorScheme } from 'react-native';
import { IconButton } from 'react-native-paper';


export function ThemeSwitcher() {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Note: In React Native, theme switching would typically be handled
    // by a theme provider context. This is a simplified version.
  };

  return (
    <View>
      <IconButton
        icon={isDark ? 'weather-sunny' : 'weather-night'}
        size={24}
        onPress={toggleTheme}
        iconColor={isDark ? '#fbbf24' : '#64748b'}
      />
    </View>
  );
}