// components/LevelIndicator.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Colors, BorderRadius, Typography } from '@/constants/theme';
import { useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  nivel: number;
  showPercentage?: boolean;
  height?: number;
  animated?: boolean;
}

export default function LevelIndicator({ nivel, showPercentage = true, height = 12, animated = true }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  let color = colors.progressHigh;
  let iconName: keyof typeof Ionicons.glyphMap = 'drop';
  if (nivel < 20) {
    color = colors.progressLow;
    iconName = 'alert';
  } else if (nivel < 50) {
    color = colors.progressMedium;
    iconName = 'drop-half';
  }
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: animated ? 1 : 1 }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.progressBarContainer, { height, borderRadius: height/2 }, animatedStyle]}>
        <Animated.View 
          style={[
            styles.progressBarFill, 
            { 
              width: `${nivel}%`, 
              backgroundColor: color,
              borderRadius: height/2,
            }
          ]}
        />
      </Animated.View>
      {showPercentage && (
        <View style={styles.percentageContainer}>
          <Ionicons name={iconName} size={14} color={color} style={styles.icon} />
          <Text style={[styles.percentage, { color: colors.text }]}>{nivel}%</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 4,
  },
  progressBarContainer: {
    flex: 1,
    backgroundColor: Colors.light.border,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
  },
  percentageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 50,
    justifyContent: 'flex-end',
  },
  percentage: {
    fontSize: 13,
    fontWeight: '700',
    ...Typography.medium,
  },
  icon: {
    marginRight: 2,
  },
});