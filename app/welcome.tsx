import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#8E97FD', '#A6ADFB']}
      style={styles.container}
    >
      <StatusBar style="light" />
      
      {/* Logo pequeño en la parte superior */}
      <View style={styles.logoContainer}>
        <View style={styles.smallLogoWrapper}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.smallLogo}
            contentFit="cover"
          />
        </View>
      </View>

      {/* Título de bienvenida */}
      <Text style={styles.welcomeTitle}>Bienvenido</Text>
      <Text style={styles.welcomeTitleII}>a MindTrack</Text>
      
      {/* Descripción */}
      <Text style={styles.description}>
        Explora la app para ayudarte a lograr tus metas y construir hábitos.
      </Text>

      {/* Ilustración central */}
      <View style={styles.illustrationContainer}>
        <View style={styles.illustrationWrapper}>
          <Image
            source={require('@/assets/images/ilustracion.jpg')}
            style={styles.illustration}
            contentFit="cover"
          />
        </View>
      </View>

      {/* Botón EMPEZAR */}
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => router.push('/sign-in' as any)}
        activeOpacity={0}
      >
        <Text style={styles.startButtonText}>EMPEZAR</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  smallLogoWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
  },
  smallLogo: {
    width: 60,
    height: 60,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 0,
  },
  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  illustrationWrapper: {
    width: 250,
    height: 250,
    borderRadius: 125,
    overflow: 'hidden',
  },
  illustration: {
    width: 250,
    height: 250,
  },
  startButton: {
    backgroundColor: '#ebeaecff',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
    elevation: 0,
  },
  welcomeTitleII: {
    fontSize: 32,
    fontWeight: '300',
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  startButtonText: {
    color: '#3F414E',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

