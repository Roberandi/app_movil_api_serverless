import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';

export const useUsersViewModel = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  // Estados para el formulario
  const [matricula, setMatricula] = useState('');
  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');

  // READ (Concurrencia aplicada aquí)
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      const fetchUsersTask = api.get('/users', { headers: { Authorization: `Bearer ${token}` } });
      const fetchStatsTask = new Promise((resolve) => setTimeout(() => resolve("OK"), 500));
      
      const [res] = await Promise.all([fetchUsersTask, fetchStatsTask]);
      setUsers(res.data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los usuarios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // CREATE y UPDATE
  const saveUser = async () => {
    if (!matricula || !nombre || (!editingUser && !password)) {
      Alert.alert('Error', 'Llena los campos obligatorios');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('userToken');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = { matricula, nombre, password };

      if (editingUser) {
        // Update (PUT)
        await api.put(`/users/${editingUser.id}`, payload, config);
        Alert.alert('Éxito', 'Usuario actualizado correctamente');
      } else {
        // Create (POST)
        await api.post('/register', payload); 
        Alert.alert('Éxito', 'Usuario creado correctamente');
      }
      closeModal();
      fetchUsers(); // Recargamos la lista
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al guardar');
    }
  };

  // DELETE
  const deleteUser = async (id: number) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      await api.delete(`/users/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      Alert.alert('Éxito', 'Usuario eliminado');
      fetchUsers();
    } catch (error) {
      Alert.alert('Error', 'No se pudo eliminar al usuario');
    }
  };

  // Controladores del Modal (Formulario emergente)
  const openModal = (user: any = null) => {
    setEditingUser(user);
    if (user) {
      setMatricula(user.matricula);
      setNombre(user.nombre);
      setPassword(''); // No mostramos la contraseña encriptada
    } else {
      setMatricula('');
      setNombre('');
      setPassword('');
    }
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  return { 
    users, loading, modalVisible, editingUser, 
    matricula, setMatricula, nombre, setNombre, password, setPassword, 
    saveUser, deleteUser, openModal, closeModal 
  };
};