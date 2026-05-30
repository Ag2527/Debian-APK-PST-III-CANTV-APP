import React from 'react';
import { Pressable } from 'react-native';

export function HapticTab(props: any) {
  return (
    <Pressable
      {...props}
      onPress={(e) => {
        if (props.onPress) {
          props.onPress(e);
        }
      }}
    />
  );
}