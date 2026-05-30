// app/registro/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TextInput } from 'react-native';
import { Button, List, Divider } from 'react-native-paper';
import { Colors } from '@/constants/theme';
import { Generador, RegistroCombustible } from '@/types';
import * as Haptics from 'expo-haptics';

export default function RegistroScreen() {
  const [generadores, setGeneradores] = useState<Generador[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [litros, setLitros] = useState('');
  const [horas, setHoras] = useState('');
  const [nivel, setNivel] = useState('');
  const [comentario, setComentario] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    cargarGeneradores();
  }, []);

  const cargarGeneradores = async () => {
    try {
      const guardados = await AsyncStorage.getItem('generadores');
      if (guardados) {
        setGeneradores(JSON.parse(guardados));
      } else {
        const defaults = [
          { id: 'G-001', nombre: 'Generador Principal', nivel: 75, estado: 'Operativo', ubicacion: 'Sede Santa Elena', litrosActuales: 750, capacidadTotal: 1000, consumoPorHora: 45 },
          { id: 'G-002', nombre: 'Generador Secundario', nivel: 45, estado: 'Operativo', ubicacion: 'Sede Santa Elena', litrosActuales: 450, capacidadTotal: 1000, consumoPorHora: 38 },
          { id: 'G-003', nombre: 'Generador Reserva', nivel: 15, estado: 'Alerta', ubicacion: 'Sede Santa Elena', litrosActuales: 150, capacidadTotal: 1000, consumoPorHora: 42 },
        ];
        await AsyncStorage.setItem('generadores', JSON.stringify(defaults));
        setGeneradores(defaults);
      }
    } catch (error) {
      console.error('Error cargando generadores:', error);
    } finally {
      setLoading(false);
    }
  };

  const calcularConsumoPorHora = () => {
    const litrosNum = parseFloat(litros);
    const horasNum = parseFloat(horas);
    if (!isNaN(litrosNum) && !isNaN(horasNum) && horasNum > 0) {
      return (litrosNum / horasNum).toFixed(1);
    }
    return null;
  };

  const handleGuardar = async () => {
    if (!selectedId) {
      Alert.alert('Error', 'Seleccione un generador');
      return;
    }
    const litrosNum = parseFloat(litros);
    if (isNaN(litrosNum) || litrosNum <= 0) {
      Alert.alert('Error', 'Ingrese litros válidos');
      return;
    }
    const horasNum = parseFloat(horas);
    if (isNaN(horasNum) || horasNum <= 0) {
      Alert.alert('Error', 'Ingrese horas de operación válidas');
      return;
    }
    let nivelNum = parseInt(nivel);
    if (isNaN(nivelNum)) nivelNum = 0;
    if (nivelNum < 0 || nivelNum > 100) {
      Alert.alert('Error', 'Nivel debe estar entre 0 y 100');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const nuevoRegistro: RegistroCombustible = {
      id: Date.now().toString(),
      generadorId: selectedId,
      litros: litrosNum,
      horasOperacion: horasNum,
      nivel: nivelNum,
      fecha: new Date().toISOString(),
      comentario,
      pendiente: true,
      timestampLocal: Date.now(),
    };

    try {
      // Guardar registro pendiente
      const pendientesRaw = await AsyncStorage.getItem('registrosPendientes');
      const pendientes = pendientesRaw ? JSON.parse(pendientesRaw) : [];
      pendientes.push(nuevoRegistro);
      await AsyncStorage.setItem('registrosPendientes', JSON.stringify(pendientes));

      // Actualizar nivel del generador local
      const nuevosGeneradores = generadores.map(g =>
        g.id === selectedId
          ? {
              ...g,
              nivel: nivelNum,
              estado: nivelNum < 20 ? 'Alerta' : 'Operativo',
              litrosActuales: g.capacidadTotal ? (g.capacidadTotal * nivelNum) / 100 : g.litrosActuales,
            }
          : g
      );
      await AsyncStorage.setItem('generadores', JSON.stringify(nuevosGeneradores));
      setGeneradores(nuevosGeneradores);

      Alert.alert('Éxito', 'Registro guardado localmente. Se sincronizará cuando haya internet.');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el registro');
      console.error(error);
    }
  };

  const consumoPorHora = calcularConsumoPorHora();

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.light.background }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Seleccione generador</Text>
        {generadores.map(g => (
          <List.Item
            key={g.id}
            title={g.nombre}
            description={`Nivel actual: ${g.nivel}% · ${g.ubicacion}`}
            left={props => <List.Icon {...props} icon="generator" />}
            onPress={() => setSelectedId(g.id)}
            style={[styles.listItem, selectedId === g.id && styles.selectedItem]}
          />
        ))}
        <Divider style={styles.divider} />

        <Text style={styles.label}>Litros consumidos</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={litros}
          onChangeText={setLitros}
          placeholder="Ej: 150"
        />

        <Text style={styles.label}>Horas de operación</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={horas}
          onChangeText={setHoras}
          placeholder="Ej: 5.5"
        />

        <Text style={styles.label}>Nivel actual (%)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={nivel}
          onChangeText={setNivel}
          placeholder="Ej: 45"
        />

        {consumoPorHora && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>⚙️ Consumo estimado: {consumoPorHora} L/h</Text>
          </View>
        )}

        <Text style={styles.label}>Comentario (opcional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          numberOfLines={3}
          value={comentario}
          onChangeText={setComentario}
          placeholder="Observaciones"
        />

        <Button mode="contained" onPress={handleGuardar} style={styles.saveButton} icon="content-save">
          Guardar registro
        </Button>

        <Text style={styles.offlineNote}>
          💾 Modo offline: El registro se guardará localmente y se sincronizará automáticamente
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: 16 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 4, color: '#212529' },
  input: {
    borderWidth: 1,
    borderColor: '#DEE2E6',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FFF',
    marginBottom: 8,
  },
  textArea: { height: 80, textAlignVertical: 'top' },
  listItem: { backgroundColor: '#FFF', marginBottom: 4, borderRadius: 8 },
  selectedItem: { backgroundColor: '#E3F2FD', borderWidth: 1, borderColor: Colors.light.tint },
  divider: { marginVertical: 16 },
  infoBox: { backgroundColor: '#E9ECEF', padding: 12, borderRadius: 8, marginVertical: 8 },
  infoText: { fontSize: 14, fontWeight: '500', color: '#0033A0' },
  saveButton: { marginTop: 24, backgroundColor: Colors.light.tint, paddingVertical: 6, borderRadius: 8 },
  offlineNote: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 12,
    color: '#6C757D',
    fontStyle: 'italic',
  },
});