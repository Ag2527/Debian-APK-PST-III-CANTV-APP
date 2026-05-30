// app/(tabs)/alertas.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Button, Badge } from 'react-native-paper';
import { Colors } from '@/constants/theme';
import { Alerta, Generador } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function AlertasScreen() {
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarAlertas();
  }, []);

const nuevasAlertas = generadores
  .filter(g => g.nivel < 20)
  .map(g => ({
    id: `alerta-${g.id}-${Date.now()}`,
    titulo: 'Nivel crítico de combustible',
    mensaje: `${g.nombre} tiene solo ${g.nivel}% de combustible (${g.litrosActuales ?? 0}L)`,
    generadorId: g.id,        // ← antes era "generador"
    fecha: new Date().toLocaleString(),
    leida: false,
    nivel: g.nivel,
  }));

  const marcarLeida = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAlertas(prev => prev.map(a => (a.id === id ? { ...a, leida: true } : a)));
  };

  const noLeidas = alertas.filter(a => !a.leida).length;

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Cargando alertas...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.light.background }}>
      {/* El header nativo ya está en _layout.tsx, aquí solo el contenido */}
      <ScrollView contentContainerStyle={styles.container}>
        {/* Mostrar contador en un badge flotante o en el propio header, pero lo ponemos aquí */}
        {noLeidas > 0 && (
          <View style={styles.badgeContainer}>
            <Badge style={styles.badge}>{noLeidas} nuevas</Badge>
          </View>
        )}

        {alertas.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="checkmark-circle" size={64} color="#2DC653" />
            <Text style={styles.emptyText}>No hay alertas activas</Text>
          </View>
        ) : (
          alertas.map(alerta => (
            <Card key={alerta.id} style={[styles.card, !alerta.leida && styles.unread]}>
              <Card.Content>
                <View style={styles.header}>
                  <Ionicons name="warning" size={24} color="#DC3545" />
                  <Text style={styles.title}>{alerta.titulo}</Text>
                </View>
                <Text style={styles.message}>{alerta.mensaje}</Text>
                <Text style={styles.date}>{alerta.fecha}</Text>
                {!alerta.leida && (
                  <Button mode="text" onPress={() => marcarLeida(alerta.id)} style={styles.button}>
                    Marcar como atendida
                  </Button>
                )}
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: 16 },
  badgeContainer: { alignItems: 'flex-end', marginBottom: 8 },
  badge: { backgroundColor: '#DC3545' },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { marginTop: 16, fontSize: 16, color: '#6C757D' },
  card: { marginBottom: 12, borderRadius: 12 },
  unread: { borderLeftWidth: 4, borderLeftColor: '#DC3545' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#212529' },
  message: { fontSize: 14, color: '#495057', marginBottom: 8 },
  date: { fontSize: 11, color: '#6C757D', marginBottom: 8 },
  button: { alignSelf: 'flex-start' },
});