import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SignUpScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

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
        {/* Header con gradiente */}
        <LinearGradient
          colors={['#ffffffff', '#ffffffff']}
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
          <Text style={styles.title}>Crear cuenta</Text>

          {/* Botones de login social */}
          <TouchableOpacity
            style={styles.facebookButton}
            activeOpacity={0.8}
            onPress={() => router.push('/wake-up-time' as any)}
          >
            <View style={styles.socialButtonContent}>
              <Text style={styles.facebookF}>f</Text>
              <Text style={styles.facebookButtonText}>REGISTRARSE CON FACEBOOK</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.googleButton}
            activeOpacity={0.8}
            onPress={() => router.push('/wake-up-time' as any)}
          >
            <View style={styles.socialButtonContent}>
              <Text style={styles.googleG}>G</Text>
              <Text style={styles.googleButtonText}>REGISTRARSE CON GOOGLE</Text>
            </View>
          </TouchableOpacity>

          {/* Separador */}
          <View style={styles.separator}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>O REGISTRATE CON TU CORREO</Text>
            <View style={styles.separatorLine} />
          </View>

          {/* Campos de entrada */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Nombre"
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoCorrect={false}
            />
            {name.length > 0 && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#4CAF50"
                style={styles.checkIcon}
              />
            )}
          </View>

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
            {email.length > 0 && email.includes('@') && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#4CAF50"
                style={styles.checkIcon}
              />
            )}
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? 'eye-off' : 'eye'}
                size={24}
                color="#999"
              />
            </TouchableOpacity>
            {password.length > 0 && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#4CAF50"
                style={styles.checkIcon}
              />
            )}
          </View>

          {/* Checkbox de Privacy Policy */}
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setAgreedToPrivacy(!agreedToPrivacy)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, agreedToPrivacy && styles.checkboxChecked]}>
              {agreedToPrivacy && (
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              )}
            </View>
            <Text style={styles.checkboxText}>He leido las politicas de privacidad</Text>
          </TouchableOpacity>

          {/* Botón de registro */}
          <TouchableOpacity
            style={[
              styles.signUpButton,
              (!agreedToPrivacy || !name || !email || !password) && styles.signUpButtonDisabled,
            ]}
            activeOpacity={0.8}
            disabled={!agreedToPrivacy || !name || !email || !password}
            onPress={() => router.push('/wake-up-time' as any)}
          >
            <Text style={styles.signUpButtonText}>EMPEZAR</Text>
          </TouchableOpacity>

          {/* Sign In link */}
          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>YA TIENES UNA CUENTA? </Text>
            <TouchableOpacity onPress={() => router.push('/sign-in' as any)}>
              <Text style={styles.signInLink}>INICIAR SESION</Text>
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
    position: 'relative',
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
    paddingRight: 50,
  },
  checkIcon: {
    position: 'absolute',
    right: 40,
    top: 14,
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
    top: 14,
    padding: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#B8A9D4',
    borderColor: '#B8A9D4',
  },
  checkboxText: {
    color: '#666',
    fontSize: 14,
    flex: 1,
  },
  signUpButton: {
    backgroundColor: '#8E97FD',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    elevation: 0,
  },
  signUpButtonDisabled: {
    backgroundColor: '#D0D0D0',
    opacity: 0.6,
  },
  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 40,
  },
  signInText: {
    color: '#999',
    fontSize: 14,
  },
  signInLink: {
    color: '#8E97FD',
    fontSize: 14,
    fontWeight: '600',
  },
});

