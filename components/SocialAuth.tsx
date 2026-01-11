import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import GoogleIcon from '@/components/GoogleIcon';

interface SocialAuthProps {
  type: 'login' | 'signup';
}

export default function SocialAuth({ type }: SocialAuthProps) {
  const router = useRouter();

  const handleFacebookAuth = async () => {
    console.log('Facebook auth');
  };

  const handleGoogleAuth = async () => {
    console.log('Google auth');
  };

  const handleAppleAuth = async () => {
    console.log('Apple auth');
  };

  return (
    <View style={styles.container}>
      <View style={styles.linkView}>
        <Text style={styles.linkText}>
          {type === 'signup'
            ? 'Already have an account?'
            : "Don't have an account?"}
        </Text>
        <TouchableOpacity
          onPress={() =>
            router.push(type === 'signup' ? '/(auth)/login' : '/(auth)/signup')
          }
        >
          <Text style={styles.link}>
            {type === 'signup' ? 'Sign in here' : 'Sign up here'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dividerContainer}>
        <Text style={styles.dividerText}>Or continue with Account</Text>
      </View>

      <View style={styles.socialContainer}>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={handleFacebookAuth}
        >
          <FontAwesome name='facebook' size={24} color='#02101b' />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={handleGoogleAuth}
        >
          <GoogleIcon size={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton} onPress={handleAppleAuth}>
          <AntDesign name='apple' size={24} color='#02101b' />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
  },
  linkView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: 5,
    borderBottomWidth: 2,
    borderBottomColor: '#D7D9DB',
    paddingBottom: 20,
  },
  linkText: {
    color: '#7D7F81',
    fontFamily: 'PTSans_400Regular',
    fontSize: 14,
  },
  link: {
    color: '#3cb77e',
    fontFamily: 'PTSans_700Bold',
    fontSize: 14,
  },
  dividerContainer: {
    marginVertical: 25,
  },
  dividerText: {
    marginHorizontal: 15,
    color: '#7D7F81',
    fontFamily: 'PTSans_400Regular',
    fontSize: 14,
    textAlign: 'center',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      android: {
        elevation: 1,
      },
    }),
  },
});
