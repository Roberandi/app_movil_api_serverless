import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Modal, TextInput, ActivityIndicator } from 'react-native';
import { useUsersViewModel } from '../viewmodels/useUsersViewModel';

export default function UsersScreen({ onBack }: { onBack: () => void }) {
  const { 
    users, loading, modalVisible, editingUser, 
    matricula, setMatricula, nombre, setNombre, password, setPassword, 
    saveUser, deleteUser, openModal, closeModal 
  } = useUsersViewModel();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.btnText}>⬅ Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Gestión CRUD</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => openModal()}>
          <Text style={styles.btnText}>+ Nuevo</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator size="large" color="#007BFF" style={{marginTop: 20}} /> : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.name}>{item.nombre}</Text>
                <Text style={styles.matricula}>{item.matricula}</Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => openModal(item)}>
                  <Text style={styles.btnText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteUser(item.id)}>
                  <Text style={styles.btnText}>Borrar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      {/* MODAL DEL FORMULARIO DE USUARIO */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}</Text>
            
            <TextInput style={styles.input} placeholder="Matrícula" value={matricula} onChangeText={setMatricula} />
            <TextInput style={styles.input} placeholder="Nombre Completo" value={nombre} onChangeText={setNombre} />
            <TextInput style={styles.input} placeholder="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />

            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.button, {backgroundColor: '#ccc'}]} onPress={closeModal}>
                <Text>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={saveUser}>
                <Text style={styles.btnText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, alignItems: 'center', backgroundColor: '#fff', elevation: 2 },
  title: { fontSize: 20, fontWeight: 'bold' },
  backBtn: { backgroundColor: '#6c757d', padding: 8, borderRadius: 5 },
  addBtn: { backgroundColor: '#28a745', padding: 8, borderRadius: 5 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fff', padding: 15, margin: 10, borderRadius: 8, elevation: 2 },
  name: { fontSize: 18, fontWeight: 'bold' },
  matricula: { color: '#666' },
  actions: { flexDirection: 'row', gap: 10 },
  editBtn: { backgroundColor: '#ffc107', padding: 8, borderRadius: 5, justifyContent: 'center' },
  deleteBtn: { backgroundColor: '#dc3545', padding: 8, borderRadius: 5, justifyContent: 'center' },
  modalOverlay: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#fff', padding: 20, margin: 20, borderRadius: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, marginBottom: 10 },
  modalActions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
  button: { backgroundColor: '#007BFF', padding: 10, borderRadius: 5, minWidth: 100, alignItems: 'center' }
});