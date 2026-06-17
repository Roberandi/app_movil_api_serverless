import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';

export const useHomeViewModel = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Sacamos la llave de la caja fuerte
      const token = await AsyncStorage.getItem('userToken');
      if (!token) return;

      // === REQUISITO DE PARALELISMO / CONCURRENCIA ===
      // Preparamos dos tareas asíncronas
      
      // Tarea A: Buscar la lista de usuarios (con el Token)
      const fetchUsersTask = api.get('/users', {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Tarea B: Tarea simulada paralela (ej. buscar configuraciones o estadísticas)
      const fetchStatsTask = new Promise((resolve) => setTimeout(() => resolve("Estadísticas cargadas"), 1000));

      // Ejecutamos ambas tareas AL MISMO TIEMPO usando Promise.all
      const [usersResponse, statsResponse] = await Promise.all([fetchUsersTask, fetchStatsTask]);

      // Guardamos los usuarios leídos
      setUsers(usersResponse.data);
      console.log("Promesa Paralela finalizada:", statsResponse);

    } catch (error) {
      console.log("Error al cargar datos", error);
    } finally {
      setLoading(false);
    }
  };

  // Se ejecuta automáticamente al abrir la pantalla
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
  };

  return { users, loading, logout };
};