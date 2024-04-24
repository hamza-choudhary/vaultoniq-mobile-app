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

import {ROUTES} from '../constants/routes';
import {API_ROUTES} from '../service/apiRoutes';
import {usePost} from '../service/networkRequestService';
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

  const {error, isLoading, performRequest} = usePost();

  const navigation = useNavigation();

  const handleInputChange = (name, value) => {
    setInputs(prevInputs => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  async function handleSubmit() {
    if (inputs.username.length < 2 || inputs.password.length < 2) {
      return;
    }
    const response = await performRequest({
      url: API_ROUTES.AUTH.LOGIN,
      payload: {username: inputs.username, password: inputs.password},
    });
    const {refresh, access} = response;

    await AsyncStorage.setItem('@refreshToken', refresh);
    await AsyncStorage.setItem('@accessToken', access);

    navigation.navigate(ROUTES.BOTTOM_NAVIGATOR);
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
            label={'Your password'}
            value={inputs.password}
            placeholder={'Password'}
            onChange={text => handleInputChange('password', text)}
            secureTextEntry={true}
          />
          <AppButton btnText={'Sign in'} onPress={handleSubmit} />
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
    // fontWeight: '500',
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
});

export default LoginScreen;
