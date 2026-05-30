// app/(auth)/index.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Card, Title, Button, ActivityIndicator } from 'react-native-paper';
import { Colors } from '@/constants/theme';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Ingrese usuario y contraseña');
      return;
    }
    setLoading(true);
    try {
      // Validación simple (después conectarás a backend real)
      await AsyncStorage.setItem('user', JSON.stringify({ username, role: 'tecnico' }));
      setTimeout(() => {
        router.replace('/(tabs)');
        setLoading(false);
      }, 500);
    } catch (error) {
      Alert.alert('Error', 'No se pudo iniciar sesión');
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>CANTV Lara</Title>
          <Title style={styles.subtitle}>Gestión de Combustible</Title>
          
          <TextInput
            style={styles.input}
            placeholder="Usuario"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <Button 
            mode="contained" 
            onPress={handleLogin} 
            loading={loading}
            style={styles.button}
          >
            Iniciar Sesión
          </Button>
          
          <Text style={styles.offlineText}>
            Modo Offline - Los datos se sincronizarán al recuperar conexión
          </Text>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16, backgroundColor: '#F8F9FA' },
  card: { borderRadius: 12, elevation: 4 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: Colors.light.tint },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 24, color: '#6C757D' },
  input: { height: 48, borderColor: '#DEE2E6', borderWidth: 1, borderRadius: 8, marginBottom: 12, paddingHorizontal: 12, backgroundColor: '#FFF' },
  button: { marginTop: 8, backgroundColor: Colors.light.tint, paddingVertical: 4 },
  offlineText: { marginTop: 16, textAlign: 'center', color: '#6C757D', fontStyle: 'italic', fontSize: 12 },
});