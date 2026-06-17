import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import DashboardScreen from '../../src/views/DashboardScreen';
import LoginScreen from '../../src/views/LoginScreen';
import RegisterScreen from '../../src/views/RegisterScreen';
import UsersScreen from '../../src/views/UsersScreen';
// NUEVO: Importamos la pantalla de notificaciones
import NotificationScreen from '../../src/views/NotificationScreen';

export default function App() {
  // NUEVO: El estado ahora incluye 'notifications'
  const [currentScreen, setCurrentScreen] = useState<'login' | 'register' | 'dashboard' | 'users' | 'notifications'>('login');
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('userToken');
      if (token) setCurrentScreen('dashboard');
      setChecking(false);
    };
    checkToken();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    setCurrentScreen('login');
  };

  if (checking) {
    return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator size="large" /></View>;
  }

  // --- FLUJO DE NAVEGACIÓN ---
  if (currentScreen === 'login') {
    return (
      <LoginScreen 
        onLoginSuccess={() => setCurrentScreen('dashboard')} 
        onNavigateToRegister={() => setCurrentScreen('register')} 
      />
    );
  } 
  
  if (currentScreen === 'register') {
    return <RegisterScreen onBack={() => setCurrentScreen('login')} />;
  }

  if (currentScreen === 'dashboard') {
    return (
      <DashboardScreen 
        onNavigateToUsers={() => setCurrentScreen('users')} 
        onNavigateToNotifications={() => setCurrentScreen('notifications')} // NUEVO: Pasamos la navegación
        onLogout={handleLogout} 
      />
    );
  }

  if (currentScreen === 'users') {
    return <UsersScreen onBack={() => setCurrentScreen('dashboard')} />;
  }

  // NUEVO: Mostramos la pantalla de notificaciones
  if (currentScreen === 'notifications') {
    return <NotificationScreen onBack={() => setCurrentScreen('dashboard')} />;
  }
}