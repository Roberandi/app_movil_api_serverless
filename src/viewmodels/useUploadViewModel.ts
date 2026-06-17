import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert } from 'react-native';
import { api } from '../services/api';

export const useUploadViewModel = () => {
  const [uploading, setUploading] = useState(false);

  // Función 1: Abre la galería del celular
  const pickAndUploadImage = async () => {
    // Pedimos permiso y abrimos la galería
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7, // Comprimimos un poco la imagen para que suba rápido
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      await uploadToServer(uri); // Llamamos a la Función 2
    }
  };

  // Función 2: Prepara la foto y la envía a Go
  const uploadToServer = async (uri: string) => {
    setUploading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');

      // En React Native, los archivos se envían usando FormData
      const formData = new FormData();
      const filename = uri.split('/').pop() || 'photo.jpg';
      
      // Magia negra de React Native para enviar archivos
      formData.append('file', {
        uri: uri,
        name: filename,
        type: 'image/jpeg',
      } as any);

      // Hacemos el POST a tu ruta de Go
      await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });

      Alert.alert('¡Éxito!', 'Tu foto voló al servidor de Go y se guardó en AWS Lambda');

    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al subir la imagen');
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  return { uploading, pickAndUploadImage };
};