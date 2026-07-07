import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

export default function Login({ navigation }: any) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<any>({});
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    let newErrors: any = {};

    const gmailRegex = /^[A-Za-z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email.trim())) {
      newErrors.email = 'Email must be a valid @gmail.com address.';
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      newErrors.password = 'Password must be alphanumeric and at least 6 characters.';
    }

    if (!isLogin) {
      if (!name.trim()) {
        newErrors.name = 'Name is required.';
      }
      if (!country.trim()) {
        newErrors.country = 'Country is required.';
      }
      if (!/^\d{10}$/.test(phone)) {
        newErrors.phone = 'Phone number must be 10 digits.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    if (isLogin) {
      try {
        const storedUsers = await AsyncStorage.getItem('users');
        if (storedUsers) {
          const users = JSON.parse(storedUsers);
          const foundUser = users.find(
            (u: any) => u.email === email.trim() && u.password === password
          );
          if (foundUser) {
            await AsyncStorage.setItem('currentUser', JSON.stringify(foundUser));

            Toast.show({
              type: 'success',
              text1: 'Successfully logged in',
              text2: `Welcome back, ${foundUser.name}!`
            });
            navigation.navigate('Tabs');
          } else {
            Toast.show({ type: 'error', text1: 'Invalid email or password' });
          }
        } else {
          Toast.show({ type: 'error', text1: 'No user found. Please sign up first.' });
        }
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        const storedUsers = await AsyncStorage.getItem('users');
        let users = storedUsers ? JSON.parse(storedUsers) : [];

        const exists = users.some((u: any) => u.email === email.trim());
        if (exists) {
          Toast.show({ type: 'error', text1: 'Account already exists with this email.' });
          return;
        }

        const newUser = { name, country, phone, email: email.trim(), password };
        users.push(newUser);

        await AsyncStorage.setItem('users', JSON.stringify(users));
        Toast.show({ type: 'success', text1: 'Successfully account created' });
        setIsLogin(true);
        setName('');
        setCountry('');
        setPhone('');
        setEmail('');
        setPassword('');
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'android' ? 'padding' : undefined}
    >

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{isLogin ? 'Login' : 'Signup'}</Text>

        <Text style={styles.label}>Email <Text style={styles.required}>*</Text></Text>
        <TextInput
          placeholder="Email Address"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <Text style={styles.label}>Password <Text style={styles.required}>*</Text></Text>
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            style={[{ flex: 1, marginLeft: 7 }]}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon name={showPassword ? 'eye-off' : 'eye'} size={22} color="#333" style={styles.eyeIcon} />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        {!isLogin && (
          <>
            <Text style={styles.label}>Name <Text style={styles.required}>*</Text></Text>
            <TextInput
              placeholder="Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            {errors.name && <Text style={styles.error}>{errors.name}</Text>}

            <Text style={styles.label}>Phone number <Text style={styles.required}>*</Text></Text>
            <TextInput
              placeholder="Phone Number"
              style={styles.input}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(text) => {
                if (text.length <= 10) setPhone(text);
              }}
            />
            {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

            <Text style={styles.label}>Country <Text style={styles.required}>*</Text></Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={country}
                onValueChange={(itemValue: string) => setCountry(itemValue)}
              >
                <Picker.Item label="Select Country" value="" />
                <Picker.Item label="India" value="India" />
                <Picker.Item label="USA" value="USA" />
                <Picker.Item label="UK" value="UK" />
                <Picker.Item label="Canada" value="Canada" />
                <Picker.Item label="Australia" value="Australia" />
              </Picker>
            </View>
            {errors.country && <Text style={styles.error}>{errors.country}</Text>}
          </>
        )}

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>{isLogin ? 'Login' : 'Signup'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={styles.switchText}>
            {isLogin ? (
              <>
                Don't have an account? <Text style={styles.switchHighlight}>Sign Up</Text>
              </>
            ) : (
              <>
                Already have an account? <Text style={styles.switchHighlight}>Login</Text>
              </>
            )}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: width * 0.06,
  },

  title: {
    fontSize: width * 0.09,
    fontWeight: 'bold',
    marginBottom: height * 0.04,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: width * 0.03,
    paddingHorizontal: width * 0.04,
    height: height * 0.07,
    marginBottom: height * 0.02,
    fontSize: width * 0.045,
  },

  error: { 
    color: 'red', 
    fontSize: 14, 
    marginBottom: 10, 
    marginLeft: 4 
  },

   button: {
    backgroundColor: '#2D6936',
    height: height * 0.07,
    borderRadius: width * 0.03,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: height * 0.02,
  },

  buttonText: {
    color: '#fff',
    fontSize: width * 0.05,
    fontWeight: 'bold',
  },


  switchText: { 
    textAlign: 'center', 
    color: 'grey', 
    marginTop: 10 
  },

  passwordContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    marginBottom: 6 
  },

  eyeIcon: { 
    paddingHorizontal: 10 
  },

  label: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 4, 
    color: '#333' 
  },

  required: { 
    color: 'red' 
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
    overflow: 'hidden'
  },
  
  switchHighlight: {
    color: 'black',
  },
});
