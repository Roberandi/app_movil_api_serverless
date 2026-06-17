import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { api } from '../services/api';

export default function RegisterScreen({ onBack }: { onBack: () => void }) {
  const [matricula, setMatricula] = useState('');
  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      await api.post('/register', { matricula, nombre, password });
      Alert.alert('Éxito', 'Cuenta creada. Ahora puedes iniciar sesión');
      onBack(); // Te devuelve al login
   // Cambia el catch por esto:
     } catch (e: any) {
      const errorReal = e.response?.data?.error || e.message || "Error desconocido";
      Alert.alert('Error técnico', errorReal);
      console.log("Error detallado:", e);
     }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear Cuenta</Text>
      <TextInput style={styles.input} placeholder="Matrícula" value={matricula} onChangeText={setMatricula} />
      <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
      <TextInput style={styles.input} placeholder="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={handleRegister}><Text style={styles.buttonText}>Registrarse</Text></TouchableOpacity>
      <TouchableOpacity onPress={onBack} style={{marginTop: 15}}><Text style={{textAlign: 'center'}}>Volver</Text></TouchableOpacity>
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