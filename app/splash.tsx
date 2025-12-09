import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navegar a la pantalla de bienvenida después de 2 segundos
    const timer = setTimeout(() => {
      router.replace('/welcome' as any);
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <LinearGradient
      colors={['#92A3FD', '#A6ADFB']}
      style={styles.container}
    >
      <StatusBar style="light" />
      <View style={styles.logoContainer}>
        {/* Coloca tu logo en: assets/images/logo.png */}
        <View style={styles.logoWrapper}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.logo}
            contentFit="cover"
          />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: 'hidden',
  },
  logo: {
    width: 200,
    height: 200,
  },
});

