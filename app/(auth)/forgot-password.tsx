import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { resetPassword } from '@/services/auth';
import Input from '@/components/UI/Input';
import Button from '@/components/UI/Button';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleResetPassword = async () => {
    try {
      await resetPassword(email);
      setSuccess(true);
    } catch (err) {
      setError('Failed to send reset email');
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
          <Text style={styles.title}>Forgot Password</Text>
          {success ? (
            <>
              <Text style={styles.success}>Password reset email sent!</Text>
              <Text style={styles.description}>
                Check your inbox and follow the instructions to reset your
                password.
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.description}>
                Enter your email address to receive a reset link and gain access
                to your account.
              </Text>
              <Input
                placeholder='Email Address'
                value={email}
                onChangeText={setEmail}
                autoCapitalize='none'
                keyboardType='email-address'
                icon={<Ionicons name='mail' size={16} color='#484848' />}
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <Button onPress={handleResetPassword} isLoading={isLoading}>
                Continue
              </Button>
            </>
          )}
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
    justifyContent: 'center',
    paddingTop: 100,
    paddingBottom: 250,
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
    marginBottom: 35,
    fontFamily: 'PTSans_400Regular',
    color: '#7D7F81',
  },
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  link: {
    color: '#1B1F22',
    fontFamily: 'PTSans_400Regular',
    fontSize: 14,
  },
  error: {
    color: 'red',
    marginBottom: 10,
    fontFamily: 'PTSans_400Regular',
  },
  success: {
    color: '#3cb77e',
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'PTSans_700Bold',
    fontSize: 18,
  },
});
