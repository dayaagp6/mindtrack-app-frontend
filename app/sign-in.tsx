import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header con gradiente que si se ve bonitoo :D */}
        <LinearGradient
          colors={['#ffffffff', '#fafeffff']}
          style={styles.header}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.content}>
          {/* Título */}
          <Text style={styles.title}>Bienvenido de vuelta</Text>

          {/* Botones de login social */}
          <TouchableOpacity
            style={styles.facebookButton}
            activeOpacity={0.8}
            onPress={() => router.push('/wake-up-time' as any)}
          >
            <View style={styles.socialButtonContent}>
              <Text style={styles.facebookF}>f</Text>
              <Text style={styles.facebookButtonText}>INGRESAR CON FACEBOOK</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.googleButton}
            activeOpacity={0.8}
            onPress={() => router.push('/wake-up-time' as any)}
          >
            <View style={styles.socialButtonContent}>
              <Text style={styles.googleG}>G</Text>
              <Text style={styles.googleButtonText}>INGRESAR CON GOOGLE</Text>
            </View>
          </TouchableOpacity>

          {/* Separador */}
          <View style={styles.separator}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>O INICIA SESION CON TU CORREO</Text>
            <View style={styles.separatorLine} />
          </View>

          {/* Campos de entrada */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Correo"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Botón de login */}
          <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.8}
            onPress={() => router.push('/wake-up-time' as any)}
          >
            <Text style={styles.loginButtonText}>INGRESAR</Text>
          </TouchableOpacity>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPasswordButton}>
            <Text style={styles.forgotPasswordText}>Olvido su contraseña?</Text>
          </TouchableOpacity>

          {/* Sign Up link */}
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>NO TIENES UNA CUENTA? </Text>
            <TouchableOpacity onPress={() => router.push('/sign-up' as any)}>
              <Text style={styles.signUpLink}>REGISTRATE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    height: 100,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#3F414E',
    textAlign: 'center',
    marginBottom: 32,
  },
  facebookButton: {
    backgroundColor: '#7583CA',
    paddingVertical: 10,
    borderRadius: 50,
    marginBottom: 16,
    elevation: 1,
  },
  socialButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  facebookF: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 12,
    width: 30,
    textAlign: 'center',
  },
  facebookButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderRadius: 50,
    marginBottom: 24,
    borderWidth: 0.7,
    borderColor: '#E0E0E0',
    elevation: 0,
  },
  googleG: {
    color: '#4285F4',
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 12,
    width: 30,
    textAlign: 'center',
  },
  googleButtonText: {
    color: '#3F414E',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ffffffff',
  },
  separatorText: {
    marginHorizontal: 16,
    color: '#999',
    fontSize: 14,
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F2F3F7',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 15,
    fontSize: 16,
    color: '#000',
    borderWidth: 0,
    borderColor: '#E0E0E0',
  },
  loginButton: {
    backgroundColor: '#8E97FD',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    elevation: 0,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  forgotPasswordButton: {
    alignItems: 'center',
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: '#3F414E',
    fontSize: 14,
    fontWeight: '500',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 40,
  },
  signUpText: {
    color: '#999',
    fontSize: 14,
  },
  signUpLink: {
    color: '#8E97FD',
    fontSize: 14,
    fontWeight: '600',
  },
});

