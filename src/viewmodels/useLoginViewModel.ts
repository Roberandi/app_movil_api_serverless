import { useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';

export const useLoginViewModel = () => {
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Agregamos onSuccess como parámetro
  const login = async (onSuccess: () => void) => {
    if (!matricula || !password) {
      Alert.alert('Error', 'Por favor llena todos los campos');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/login', { matricula, password });
      await AsyncStorage.setItem('userToken', response.data.token);
      
      // Si todo sale bien, ejecutamos la función que cambia de pantalla
      onSuccess();

    } catch (error) {
      Alert.alert('Error', 'Credenciales incorrectas o servidor apagado');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // El ViewModel "expone" (exporta) los datos y funciones para que la Vista los use
  return {
    matricula,
    setMatricula,
    password,
    setPassword,
    loading,
    login
  };
};