import {AppButton, ErrorMessage} from '@common/components';
import {useAuth} from '@common/hooks';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {API_ENDPOINTS, usePostMutation} from '@services';
import {isIOS} from '@utils';
import React, {useState} from 'react';
import {
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import InputItem from './components/InputItem';

export default function Login() {
  const [inputs, setInputs] = useState({
    // username: 'opar2024',
    // password: '12345678!!',
    // username: 'junaidm5',
    // password: 'tech1234',
    // username: 'matheus123',
    // password: 'tech1234',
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
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={isIOS() ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}>
        <ScrollView
          contentContainerStyle={styles.scrollViewContent}
          keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <View style={styles.logo}>
              <Image
                style={styles.img}
                source={require('@assets/images/vaultoniq_logo.png')}
              />
            </View>
            <View style={styles.gapLarge}>
              <Text style={[styles.title, styles.titleMarginTop]}>
                Sign in to your account
              </Text>
              <View style={styles.gapMedium}>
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
              </View>
              <View style={styles.gapSmall}>
                {isError && (
                  <ErrorMessage
                    message={
                      error?.response?.data?.detail ?? MESSAGES.ERRORS.LOGIN
                    }
                  />
                )}
                <AppButton
                  btnText={'Sign in'}
                  onPress={submitHandler}
                  isLoading={isPending}
                  btnStyle={styles.btn}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.BG_BASE},
  keyboardAvoidingView: {flex: 1},
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  card: {
    width: '90%',
    backgroundColor: COLORS.BG_BASE,
    shadowColor: COLORS.BLACK,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.8,
    shadowRadius: 11,
    elevation: 5,
    padding: '10%',
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  logo: {justifyContent: 'center', alignItems: 'center'},
  img: {width: '100%', resizeMode: 'contain'},
  gapLarge: {gap: hp(3)},
  titleMarginTop: {marginTop: hp(4)},
  gapMedium: {gap: hp(2)},
  gapSmall: {gap: hp(1)},
  title: {
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    textAlign: 'center',
    fontFamily: FONTS.BOLD,
  },
  btn: {paddingVertical: '5%'},
});
