import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUploadViewModel } from '../viewmodels/useUploadViewModel';

// NUEVO: Agregamos onNavigateToNotifications a las propiedades
export default function DashboardScreen({ onNavigateToUsers, onNavigateToNotifications, onLogout }: any) {
  const { uploading, pickAndUploadImage } = useUploadViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú Principal</Text>
      <Text style={styles.subtitle}>¿Qué deseas hacer hoy?</Text>

      <TouchableOpacity style={styles.menuBtn} onPress={onNavigateToUsers}>
        <Text style={styles.menuText}>👥 Gestión de Usuarios (CRUD)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuBtn, {backgroundColor: '#28a745'}]} onPress={pickAndUploadImage} disabled={uploading}>
        <Text style={styles.menuText}>{uploading ? "⏳ Subiendo archivo..." : "📸 Subir Archivo"}</Text>
      </TouchableOpacity>

      {/* NUEVO BOTÓN: Enviar Notificaciones */}
      <TouchableOpacity style={[styles.menuBtn, {backgroundColor: '#17a2b8'}]} onPress={onNavigateToNotifications}>
        <Text style={styles.menuText}>✉️ Enviar Correo (SNS/SQS)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuBtn, {backgroundColor: '#dc3545', marginTop: 50}]} onPress={onLogout}>
        <Text style={styles.menuText}>🚪 Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f0f4f8' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: '#333' },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 40 },
  menuBtn: { backgroundColor: '#007BFF', padding: 20, borderRadius: 12, marginBottom: 15, alignItems: 'center', elevation: 3 },
  menuText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});