// components/ui/icon-symbol.tsx
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

export function IconSymbol(props: { name: string; size: number; color: string }) {
  return <Ionicons name={props.name as any} size={props.size} color={props.color} />;
}