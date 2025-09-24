import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import 'react-native-gesture-handler';
import SplashScreen from './src/components/SplashScreen';
import LoginScreen from './src/components/LoginScreen';
import StackNavigator from './src/navigation/StackNavigator';
import { PopupProvider } from './src/context/PopupContext';
import { CartProvider } from './src/context/CartContext';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSplashComplete = () => {
    setIsLoading(false);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleSkipLogin = () => {
    setIsLoggedIn(true);
  };

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <SafeAreaView style={{ flex: 1 }}>
          <SplashScreen onNavigate={handleSplashComplete} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  if (!isLoggedIn) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <SafeAreaView style={{ flex: 1 }}>
          <PopupProvider>
            <CartProvider>
              <LoginScreen 
                navigation={{ 
                  navigateToHome: handleLoginSuccess 
                }} 
              />
            </CartProvider>
          </PopupProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <SafeAreaView style={{ flex: 1 }}>
        <PopupProvider>
          <CartProvider>
            <NavigationContainer>
              <StackNavigator />
            </NavigationContainer>
          </CartProvider>
        </PopupProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}