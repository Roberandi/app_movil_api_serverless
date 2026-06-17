import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { api } from '../services/api';

export default function NotificationScreen({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const sendNotification = async () => {
    if (!email || !subject || !message) {
      Alert.alert('Error', 'Por favor llena todos los campos');
      return;
    }
    
    setLoading(true);
    try {
      // Consumimos el nuevo endpoint que creamos en Go
      await api.post('/notifications/send', { email, subject, message });
      Alert.alert('Éxito', 'Mensaje enviado correctamente a la cola de AWS.');
      setEmail(''); 
      setSubject(''); 
      setMessage('');
    } catch (error) {
      Alert.alert('Error', 'Error al enviar mensaje.');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sistema de Mensajería</Text>
      <Text style={styles.subtitle}>Enviando a través de SNS y SQS</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Correo destino" 
        value={email} 
        onChangeText={setEmail} 
        autoCapitalize="none" 
        keyboardType="email-address" 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Asunto" 
        value={subject} 
        onChangeText={setSubject} 
      />
      <TextInput 
        style={[styles.input, {height: 100, textAlignVertical: 'top'}]} 
        placeholder="Mensaje" 
        value={message} 
        onChangeText={setMessage} 
        multiline 
      />

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" />
      ) : (
        <TouchableOpacity style={styles.button} onPress={sendNotification}>
          <Text style={styles.buttonText}>Enviar a la Cola</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={onBack} style={{marginTop: 20}}>
        <Text style={{textAlign: 'center', color: '#007BFF', fontWeight: 'bold'}}>Volver al Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#007BFF', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});