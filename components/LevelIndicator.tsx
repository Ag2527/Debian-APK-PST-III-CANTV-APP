// components/LevelIndicator.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';

interface Props {
  nivel: number;
  showPercentage?: boolean;
  height?: number;
}

export default function LevelIndicator({ nivel, showPercentage = true, height = 10 }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  let color = colors.progressHigh;
  if (nivel < 20) color = colors.progressLow;
  else if (nivel < 50) color = colors.progressMedium;
  
  return (
    <View style={styles.container}>
      <ProgressBar progress={nivel / 100} color={color} style={{ height, borderRadius: height/2 }} />
      {showPercentage && (
        <Text style={[styles.percentage, { color: colors.text }]}>{nivel}%</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  percentage: {
    fontSize: 12,
    fontWeight: '600',
    minWidth: 40,
  },
});