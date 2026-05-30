// app/(tabs)/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View, Text, RefreshControl } from 'react-native';
import { Card, Button, ActivityIndicator, Chip } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import LevelIndicator from '@/components/LevelIndicator';
import OfflineBanner from '@/components/OfflineBanner';
import { Colors } from '@/constants/theme';
import { Generador } from '@/types';
import { Ionicons } from '@expo/vector-icons';

const GENERADORES_INICIALES: Generador[] = [
  { id: 'G-001', nombre: 'Generador Principal', nivel: 75, estado: 'Operativo', ubicacion: 'Sede Santa Elena', litrosActuales: 750, capacidadTotal: 1000, consumoPorHora: 45 },
  { id: 'G-002', nombre: 'Generador Secundario', nivel: 45, estado: 'Operativo', ubicacion: 'Sede Santa Elena', litrosActuales: 450, capacidadTotal: 1000, consumoPorHora: 38 },
  { id: 'G-003', nombre: 'Generador Reserva', nivel: 15, estado: 'Alerta', ubicacion: 'Sede Santa Elena', litrosActuales: 150, capacidadTotal: 1000, consumoPorHora: 42 },
];

export default function DashboardScreen() {
  const [generadores, setGeneradores] = useState<Generador[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const cargarGeneradores = async () => {
    try {
      // Opcional: Descomenta la línea de abajo si necesitas limpiar datos viejos corruptos una sola vez
      // await AsyncStorage.clear();
      
      const guardados = await AsyncStorage.getItem('generadores');
      if (guardados) {
        setGeneradores(JSON.parse(guardados));
      } else {
        await AsyncStorage.setItem('generadores', JSON.stringify(GENERADORES_INICIALES));
        setGeneradores(GENERADORES_INICIALES);
      }
    } catch (error) {
      console.error(error);
      setGeneradores(GENERADORES_INICIALES);
    } finally {
      setLoading(false);
    }
  };

  // Se envuelve en useCallback para evitar bucles infinitos de renderizado
  useFocusEffect(
    useCallback(() => {
      cargarGeneradores();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await cargarGeneradores();
    setRefreshing(false);
  };

  const totalGeneradores = generadores.length;
  const criticos = generadores.filter(g => g.nivel < 20).length;
  const nivelPromedio = totalGeneradores > 0 
    ? Math.round(generadores.reduce((a, b) => a + (b.nivel || 0), 0) / totalGeneradores) 
    : 0;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.light.background }}>
      <OfflineBanner />
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Tarjeta de resumen */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryNumber}>{totalGeneradores}</Text>
                <Text style={styles.summaryLabel}>Generadores</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryNumber}>{nivelPromedio}%</Text>
                <Text style={styles.summaryLabel}>Promedio</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={[styles.summaryNumber, criticos > 0 && { color: Colors.light.progressLow }]}>
                  {criticos}
                </Text>
                <Text style={styles.summaryLabel}>Críticos</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Botón rápido */}
        <Button
          mode="contained"
          icon="fuel"
          style={styles.fabButton}
          onPress={() => router.push('/registro/')}
        >
          Registrar consumo
        </Button>

        {/* Lista de generadores */}
        <Text style={styles.sectionTitle}>Estado actual</Text>
        {generadores.map((gen) => {
          const isCritical = gen.nivel < 20;
          
          // Renderizado seguro previniendo propiedades faltantes de versiones previas
          const litros = gen.litrosActuales ?? 0;
          const capacidad = gen.capacidadTotal ?? 0;
          const consumo = gen.consumoPorHora ?? 0;
          const autonomia = consumo > 0 ? Math.floor(litros / consumo) : 0;
          
          return (
            <Card key={gen.id} style={[styles.generatorCard, isCritical && styles.criticalCard]}>
              <Card.Content>
                <View style={styles.cardHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Ionicons name="flash-outline" size={24} color={Colors.light.tint} />
                    <Text style={styles.generatorName}>{gen.nombre}</Text>
                  </View>
                  <Chip
                    icon={gen.estado === 'Alerta' ? 'alert' : 'check'}
                    mode="flat"
                    style={gen.estado === 'Alerta' ? styles.chipAlert : styles.chipOk}
                    textStyle={{ fontSize: 10 }}
                  >
                    {gen.estado}
                  </Chip>
                </View>
                <Text style={styles.location}>{gen.ubicacion}</Text>
                <LevelIndicator nivel={gen.nivel ?? 0} />
                <View style={styles.detailsRow}>
                  <Text style={styles.detailText}>💧 {litros}L / {capacidad}L</Text>
                  <Text style={styles.detailText}>⏱️ Autonomía: {autonomia}h</Text>
                </View>
                {isCritical && (
                  <View style={styles.alertBanner}>
                    <Ionicons name="warning" size={16} color="#DC3545" />
                    <Text style={styles.alertText}>¡Nivel crítico! Requiere atención inmediata</Text>
                  </View>
                )}
              </Card.Content>
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: 16, paddingBottom: 32 },
  summaryCard: { marginBottom: 16, backgroundColor: '#FFF', elevation: 2 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8 },
  summaryItem: { alignItems: 'center' },
  summaryNumber: { fontSize: 28, fontWeight: 'bold', color: Colors.light.tint },
  summaryLabel: { fontSize: 12, color: '#6C757D' },
  fabButton: { marginBottom: 24, backgroundColor: Colors.light.tint, borderRadius: 8, paddingVertical: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12, color: '#212529' },
  generatorCard: { marginBottom: 12, borderRadius: 12, backgroundColor: '#FFF' },
  criticalCard: { borderWidth: 1, borderColor: Colors.light.progressLow },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  generatorName: { fontSize: 16, fontWeight: 'bold' },
  location: { fontSize: 12, color: '#6C757D', marginBottom: 12 },
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  detailText: { fontSize: 12, color: '#495057' },
  alertBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF3F3', padding: 8, borderRadius: 8, marginTop: 12, gap: 8 },
  alertText: { fontSize: 12, color: '#DC3545', fontWeight: '500' },
  chipOk: { backgroundColor: '#D4EDDA' },
  chipAlert: { backgroundColor: '#F8D7DA' },
});