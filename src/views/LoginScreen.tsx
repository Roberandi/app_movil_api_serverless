import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useLoginViewModel } from '../viewmodels/useLoginViewModel';

// Recibimos la función de navegación extra
export default function LoginScreen({ onLoginSuccess, onNavigateToRegister }: { onLoginSuccess: () => void, onNavigateToRegister: () => void }) {
  const { matricula, setMatricula, password, setPassword, loading, login } = useLoginViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <TextInput
        style={styles.input}
        placeholder="Matrícula (ej. 1-93-0001)"
        value={matricula}
        onChangeText={setMatricula}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" />
      ) : (
        <TouchableOpacity style={styles.button} onPress={() => login(onLoginSuccess)}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      )}

      {/* Botón para ir al registro */}
      <TouchableOpacity onPress={onNavigateToRegister} style={{marginTop: 20}}>
        <Text style={styles.registerLink}>¿No tienes cuenta? Regístrate aquí</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#007BFF', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  registerLink: { color: '#007BFF', textAlign: 'center', fontSize: 14, fontWeight: '600' }
});