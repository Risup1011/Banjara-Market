import React, { useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  Text,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ onNavigate }) => {
  useEffect(() => {
    console.log('SplashScreen mounted');
    const timer = setTimeout(() => {
      console.log('SplashScreen timer completed, navigating...');
      onNavigate();
    }, 3000); // 3 seconds

    return () => {
      console.log('SplashScreen cleanup');
      clearTimeout(timer);
    };
  }, [onNavigate]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Image
        source={require('../assests/SplashScreen.png')}
        style={styles.splashImage}
        resizeMode="cover"
      />
      <View style={styles.textOverlay}>
        <Text style={styles.appTitle}>Old Banjara Market</Text>
        <Text style={styles.appSubtitle}>Vintage Treasures & Antiques</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  splashImage: {
    width: width,
    height: height,
  },
  textOverlay: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  appSubtitle: {
    fontSize: 16,
    color: '#8B4513',
    textAlign: 'center',
    fontStyle: 'italic',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default SplashScreen;
