import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { signup } from '@/services/auth';
import Input from '@/components/UI/Input';
import Button from '@/components/UI/Button';
import SocialAuth from '@/components/SocialAuth';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async () => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const { data } = await signup(email, password, name);
      if (data?.user?.identities?.length === 0) {
        setError('Email already registered');
        return;
      }
      alert('Please check your email to confirm your account');
      router.push('/(auth)/login');
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <AntDesign name='left' size={20} color='#0f121d' />
        </TouchableOpacity>

        <View style={styles.formContainer}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.description}>
            Create a new account to get started and enjoy seamless access to our
            features.
          </Text>
          <Input
            placeholder='Name'
            value={name}
            onChangeText={setName}
            icon={<FontAwesome5 name='user-alt' size={14} color='#484848' />}
          />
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
          <Input
            placeholder='Confirm Password'
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            icon={<MaterialIcons name='lock' size={18} color='#484848' />}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button onPress={handleSignup} isLoading={isLoading}>
            Create Account
          </Button>

          <SocialAuth type='signup' />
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
    // justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    flex: 1,
    width: '100%',
    paddingTop: 100,
    paddingBottom: 200,
    // justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 10,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    ...Platform.select({
      android: {
        elevation: 1,
      },
    }),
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
  error: {
    color: 'red',
    marginBottom: 10,
    marginTop: -5,
    fontFamily: 'PTSans_400Regular',
  },
});
