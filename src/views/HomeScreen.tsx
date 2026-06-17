import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useHomeViewModel } from '../viewmodels/useHomeViewModel';
import { useUploadViewModel } from '../viewmodels/useUploadViewModel'; // <-- IMPORTAMOS EL NUEVO VIEWMODEL

export default function HomeScreen({ onLogout }: { onLogout: () => void }) {
  const { users, loading, logout } = useHomeViewModel();
  
  // <-- EXTRAEMOS LAS FUNCIONES DEL NUEVO VIEWMODEL
  const { uploading, pickAndUploadImage } = useUploadViewModel(); 

  const handleLogout = async () => {
    await logout();
    onLogout(); 
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Usuarios (CRUD)</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Salir</Text>
        </TouchableOpacity>
      </View>

      {/* NUEVO BOTÓN DE SUBIDA DE ARCHIVOS */}
      <TouchableOpacity 
        style={styles.uploadBtn} 
        onPress={pickAndUploadImage}
        disabled={uploading} // Se desactiva mientras sube
      >
        <Text style={styles.uploadBtnText}>
          {uploading ? "Subiendo archivo a Go..." : "📸 Subir Foto desde Galería"}
        </Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{marginTop: 20}} />
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.nombre}</Text>
              <Text style={styles.matricula}>Matrícula: {item.matricula}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
  logoutBtn: { backgroundColor: '#ff4444', padding: 10, borderRadius: 8 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  
  // Estilos del nuevo botón
  uploadBtn: { backgroundColor: '#28a745', padding: 15, marginHorizontal: 20, marginBottom: 15, borderRadius: 10, alignItems: 'center' },
  uploadBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  
  card: { backgroundColor: '#fff', padding: 20, marginHorizontal: 20, marginBottom: 10, borderRadius: 10, elevation: 2 },
  name: { fontSize: 18, fontWeight: 'bold' },
  matricula: { color: '#666', marginTop: 5 }
});