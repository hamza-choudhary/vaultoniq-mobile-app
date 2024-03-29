import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  TextInput,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

import {Color} from '../utils/colors';
import AppButton from '../components/AppButton';
import { ROUTES } from '../constants/routes';

const InputItem = ({label, placeholder, secureTextEntry, value, onChange}) => {
  return (
    <SafeAreaView style={styles.inputItem}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        style={styles.input}
        secureTextEntry={secureTextEntry}
      />
    </SafeAreaView>
  );
};

const LoginScreen = () => {
  const [inputs, setInputs] = useState({
    name: '',
    password: '',
  });
  const navigation = useNavigation();

  const handleInputChange = (name, value) => {
    setInputs(prevInputs => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginBox}>
        <Image
          source={require('../assets/vaultoniq_logo.png')}
          style={styles.logoImg}
        />
        <View style={styles.loginBoxItems}>
          <Text style={styles.title}>Sign in to your account</Text>
          <InputItem
            label={'Your name'}
            value={inputs.name}
            placeholder={'Your name'}
            onChange={text => handleInputChange('name', text)}
          />
          <InputItem
            label={'Your password'}
            value={inputs.password}
            placeholder={'Password'}
            onChange={text => handleInputChange('password', text)}
            secureTextEntry={true}
          />
          <AppButton
            btnText={'Sign in'}
            onPress={() => navigation.navigate(ROUTES.BOTTOM_NAVIGATOR)}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.background,
  },
  loginBox: {
    width: '90%',
    backgroundColor: Color.backgroundLight,
    padding: '15%',
    borderRadius: 8,
    elevation: 10,
  },
  loginBoxItems: {
    marginTop: '5%',
    gap: 20,
  },
  logoImg: {
    width: '100%',
    objectFit: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Color.white,
    textAlign: 'center',
  },

  // input item styles
  inputItem: {
    gap: 5,
    width: '100%',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: Color.white,
  },
  input: {
    backgroundColor: Color.white,
    borderRadius: 8,
    padding: '4%',
  },
});

export default LoginScreen;
