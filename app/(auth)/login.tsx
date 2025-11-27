import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { login } from '@/services/auth';
import Input from '@/components/UI/Input';
import Button from '@/components/UI/Button';
import SocialAuth from '@/components/SocialAuth';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Checkbox from 'expo-checkbox';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      await login(email, password);
      router.replace('/(tabs)');
    } catch (err: any) {
      if (err.message?.includes('Invalid login credentials')) {
        setError('Invalid email or password');
      } else if (err.message?.includes('Email not confirmed')) {
        setError('Please confirm your email first');
      } else {
        setError(err.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <AntDesign name='left' size={20} color='#0f121d' />
        </TouchableOpacity>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Log in</Text>
          <Text style={styles.description}>
            Enter your email and password to securely access your account and
            manage your services.
          </Text>
          <Input
            placeholder='Email Address'
            value={email}
            onChangeText={setEmail}
            autoCapitalize='none'
            keyboardType='email-address'
            icon={<Ionicons name='mail' size={16} color='#484848' />}
          />
          <Input
            placeholder='Password'
            value={password}
            onChangeText={setPassword}
            isPassword
            icon={<MaterialIcons name='lock' size={18} color='#484848' />}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <View style={styles.rememberForgotContainer}>
            <TouchableOpacity
              style={styles.rememberMeContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <Checkbox
                value={rememberMe}
                onValueChange={setRememberMe}
                color={rememberMe ? '#3cb77e' : undefined}
                style={styles.checkbox}
              />
              <Text style={styles.rememberMeText}>Remember me</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/(auth)/forgot-password')}
            >
              <Text style={styles.forgotLink}>Forgot Password</Text>
            </TouchableOpacity>
          </View>

          <Button onPress={handleLogin} isLoading={isLoading}>
            Login
          </Button>

          <SocialAuth type='login' />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    flex: 1,
    // justifyContent: 'center',
    paddingTop: 100,
    paddingBottom: 200,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'PTSans_700Bold',
    color: '#0f121d',
  },
  description: {
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'PTSans_400Regular',
    color: '#7D7F81',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 10,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#e8eaed',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  rememberForgotContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: -5,
    marginBottom: 15,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    marginRight: 8,
    borderRadius: 4,
    width: 18,
    height: 18,
  },
  rememberMeText: {
    fontFamily: 'PTSans_400Regular',
    fontSize: 14,
    color: '#1B1F22',
  },
  forgotLink: {
    color: '#1B1F22',
    fontFamily: 'PTSans_400Regular',
    fontSize: 14,
  },
  error: {
    color: 'red',
    marginBottom: 10,
    fontFamily: 'PTSans_400Regular',
    fontSize: 12,
    marginTop: -10,
  },
});
