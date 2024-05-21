import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import AppButton from '../components/AppButton';

import {loginRequest} from '../api';
import {ACCESS_TOKEN, REFRESH_TOKEN} from '../constants/constants';
import {MESSAGES} from '../constants/messages';
import {ROUTES} from '../constants/routes';
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
} from '../utils/ui-constants';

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
    username: '',
    password: '',
  });

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();

  const handleInputChange = (name, value) => {
    setInputs(prevInputs => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  async function handleSubmit() {
    //FIXME: add validation for both input fields + define minimum length
    // if (inputs.username.length < 2 || inputs.password.length < 2) {
    //   return;
    // }
    try {
      // setIsLoading(true);

      // const {data} = await loginRequest(inputs.username, inputs.password);
      // const {refresh, access} = data;
      // await AsyncStorage.setItem(REFRESH_TOKEN, refresh);
      // await AsyncStorage.setItem(ACCESS_TOKEN, access);

      navigation.navigate(ROUTES.BOTTOM_NAVIGATOR);
    } catch (err) {
      // const errorMessage = err.response?.data?.detail ?? MESSAGES.ERRORS.LOGIN;
      // setError(errorMessage);
    } finally {
      // setIsLoading(false);
    }
  }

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
            label={'Your user name'}
            value={inputs.name}
            placeholder={'Your user name'}
            onChange={text => handleInputChange('username', text)}
          />
          <InputItem
            label={'Password'}
            value={inputs.password}
            placeholder={'Password'}
            onChange={text => handleInputChange('password', text)}
            secureTextEntry={true}
          />
          {error && (
            <Text style={styles.error}>
              <Text style={styles.bold}>Error: </Text>
              {error}
            </Text>
          )}
          <AppButton
            btnText={'Sign in'}
            onPress={handleSubmit}
            isLoading={isLoading}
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
    backgroundColor: COLORS.BG_BASE,
  },
  loginBox: {
    width: '90%',
    backgroundColor: COLORS.BG_LIGHT,
    padding: '15%',
    borderRadius: MID_BORDER_RADIUS,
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
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    textAlign: 'center',
    fontFamily: FONTS.BOLD,
  },

  // input item styles
  inputItem: {
    gap: 5,
    width: '100%',
  },
  inputLabel: {
    // fontSize: 16,
    fontSize: hp(1.9),
    fontWeight: '600',
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
  },
  input: {
    backgroundColor: COLORS.WHITE,
    borderRadius: MID_BORDER_RADIUS,
    padding: '4%',
    fontFamily: FONTS.BASE,
    color: COLORS.BG_DARK,
    textAlignVertical: 'bottom',
  },
  error: {
    color: COLORS.RED,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  bold: {
    fontFamily: FONTS.BOLD,
    fontStyle: 'italic',
    fontWeight: 'bold',
  },
});

export default LoginScreen;
