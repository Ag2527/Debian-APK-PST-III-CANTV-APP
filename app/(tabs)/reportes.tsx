// app/(tabs)/reportes.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button, Card, Chip } from 'react-native-paper';
import { Colors } from '@/constants/theme';
import { RegistroCombustible } from '@/types';
import { Ionicons } from '@expo/vector-icons';

export default function ReportesScreen() {
  const [registros, setRegistros] = useState<RegistroCombustible[]>([]);
  const [filter, setFilter] = useState<'diario' | 'semanal' | 'mensual'>('semanal');

  useEffect(() => {
    cargarRegistros();
  }, []);

  const cargarRegistros = async () => {
    try {
      const pendientesRaw = await AsyncStorage.getItem('registrosPendientes');
      if (pendientesRaw) {
        setRegistros(JSON.parse(pendientesRaw));
      } else {
        setRegistros([]);
      }
    } catch (error) {
      console.error('Error cargando registros:', error);
    }
  };

  const exportarReporte = () => {
    Alert.alert('Exportar', 'Función en desarrollo: Se generará PDF/Excel próximamente');
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.light.background }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Card style={styles.filterCard}>
          <Card.Content>
            <Text style={styles.label}>Filtrar por período</Text>
            <View style={styles.chipRow}>
              <Chip selected={filter === 'diario'} onPress={() => setFilter('diario')}>
                Diario
              </Chip>
              <Chip selected={filter === 'semanal'} onPress={() => setFilter('semanal')}>
                Semanal
              </Chip>
              <Chip selected={filter === 'mensual'} onPress={() => setFilter('mensual')}>
                Mensual
              </Chip>
            </View>
          </Card.Content>
        </Card>

        {registros.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="document-text-outline" size={64} color="#6C757D" />
            <Text style={styles.emptyText}>No hay registros de consumo aún</Text>
          </View>
        ) : (
          registros.map(reg => (
            <Card key={reg.id} style={styles.recordCard}>
              <Card.Content>
                <Text style={styles.recordTitle}>Generador: {reg.generadorId}</Text>
                <Text>📅 {new Date(reg.fecha).toLocaleString()}</Text>
                <Text>⛽ {reg.litros} L · {reg.horasOperacion} h · Nivel {reg.nivel}%</Text>
                {reg.comentario && <Text style={styles.comment}>📝 {reg.comentario}</Text>}
                {reg.pendiente && (
                  <Chip icon="cloud-offline" style={styles.pendingChip}>
                    Pendiente de sincronización
                  </Chip>
                )}
              </Card.Content>
            </Card>
          ))
        )}

        <Button mode="contained" onPress={exportarReporte} icon="file-pdf" style={styles.exportButton}>
          Exportar a PDF / Excel
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  filterCard: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { marginTop: 16, fontSize: 16, color: '#6C757D' },
  recordCard: { marginBottom: 12, borderRadius: 12 },
  recordTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  comment: { marginTop: 8, fontStyle: 'italic', color: '#495057' },
  pendingChip: { marginTop: 8, alignSelf: 'flex-start', backgroundColor: '#FFC107' },
  exportButton: { marginTop: 24, backgroundColor: Colors.light.tint },
});