import {
  TextInput,
  StyleSheet,
  TextInputProps,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { ReactNode, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';

interface InputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  icon?: ReactNode;
  isPassword?: boolean;
}

export default function Input({
  value,
  onChangeText,
  placeholder,
  icon,
  isPassword = false,
  style,
  ...rest
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.inputContainer}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <TextInput
        style={[
          styles.input,
          icon ? styles.inputWithIcon : null,
          isPassword ? styles.inputWithPasswordIcon : null,
          style,
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor='#9c9c9c'
        secureTextEntry={isPassword && !showPassword}
        {...rest}
      />
      {isPassword && (
        <TouchableOpacity
          style={styles.eyeIconContainer}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Feather
            name={showPassword ? 'eye' : 'eye-off'}
            size={20}
            color='#505050'
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    position: 'relative',
    marginBottom: 18,
  },
  iconContainer: {
    position: 'absolute',
    left: 15,
    top: 15,
    zIndex: 1,
    ...Platform.select({
      android: {
        elevation: 1,
      },
    }),
  },
  eyeIconContainer: {
    position: 'absolute',
    right: 15,
    top: 15,
    zIndex: 1,
    ...Platform.select({
      android: {
        elevation: 1,
      },
    }),
  },
  input: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 30,
    fontFamily: 'PTSans_400Regular',
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#0f121d',
    borderColor: 'transparent',
    ...Platform.select({
      android: {
        elevation: 0.5,
      },
    }),
  },
  inputWithIcon: {
    paddingLeft: 50,
  },
  inputWithPasswordIcon: {
    paddingRight: 50,
  },
});
