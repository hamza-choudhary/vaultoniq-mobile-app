import {AppButton} from '@common/components';
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  MID_BORDER_RADIUS,
} from '@constants';
import {API_ENDPOINTS, usePostMutation} from '@services';
import {useAuth} from 'common/hooks';
import React, {useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import Toast from 'react-native-toast-message';
import InputItem from './components/InputItem';

export default function Login() {
  const [inputs, setInputs] = useState({
    username: 'junaidM3',
    password: 'tech1234',
  });

  const {login} = useAuth();

  const handleInputChange = (name, value) => {
    setInputs(prevInputs => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  const {mutate, isPending, isError, error} = usePostMutation(
    API_ENDPOINTS.LOGIN,
    successHandler,
  );

  function submitHandler() {
    //FIXME: handle validation errors
    mutate({payload: {username: inputs.username, password: inputs.password}});
  }

  async function successHandler(response) {
    const {refresh, access} = response.data;
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_LOGIN});
    await login({refreshToken: refresh, accessToken: access});
  }

  return (
    <View style={styles.container}>
      <View style={styles.loginBox}>
        <Image
          source={require('@assets/images/vaultoniq_logo.png')}
          style={styles.logoImg}
        />
        <View style={styles.loginBoxItems}>
          <Text style={styles.title}>Sign in to your account</Text>
          <InputItem
            label={'Your user name'}
            value={inputs.username}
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
          {isError && (
            <Text style={styles.error}>
              <Text style={styles.bold}>Error: </Text>
              {error.response?.data?.detail ?? MESSAGES.ERRORS.LOGIN}
            </Text>
          )}
          <AppButton
            btnText={'Sign in'}
            onPress={submitHandler}
            isLoading={isPending}
          />
        </View>
      </View>
    </View>
  );
}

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
