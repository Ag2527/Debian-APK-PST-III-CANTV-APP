// components/SyncStatus.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNetInfo } from '@react-native-community/netinfo';

export default function SyncStatus() {
  const [pendingCount, setPendingCount] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const netInfo = useNetInfo();
  
  useEffect(() => {
    loadPendingCount();
    const interval = setInterval(loadPendingCount, 5000);
    return () => clearInterval(interval);
  }, []);
  
  const loadPendingCount = async () => {
    try {
      const registros = await AsyncStorage.getItem('registrosPendientes');
      const count = registros ? JSON.parse(registros).length : 0;
      setPendingCount(count);
    } catch (error) {}
  };
  
  const syncNow = async () => {
    if (!netInfo.isConnected || syncing) return;
    setSyncing(true);
    // Aquí iría la lógica real de sincronización con el backend
    setTimeout(async () => {
      await AsyncStorage.removeItem('registrosPendientes');
      setPendingCount(0);
      setSyncing(false);
    }, 1500);
  };
  
  if (pendingCount === 0 && netInfo.isConnected) return null;
  
  return (
    <TouchableOpacity onPress={syncNow} style={styles.container}>
      <Ionicons name={syncing ? "sync-outline" : "cloud-upload-outline"} size={20} color="#FFF" />
      <Text style={styles.text}>
        {pendingCount > 0 ? `${pendingCount} pendiente(s)` : 'Sin conexión'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0033A0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  text: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
});