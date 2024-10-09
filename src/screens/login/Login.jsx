import {Button, ErrorMessage, LabelInputField} from '@common/components';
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
import {LabelPassword} from './components/LabelPassword';

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    // username: 'opar2024',
    // password: '12345678!!',
    // username: 'junaidm5',
    // password: 'tech1234',
    // username: 'matheus123',
    // password: 'tech1234',
  });
  const [validationError, setValidationError] = useState({
    username: false,
    password: false,
  });

  const {login} = useAuth();

  const handleInputChange = (name, value) => {
    setFormData(prev => ({...prev, [name]: value}));
    setValidationError(prev => ({...prev, [name]: false}));
  };

  const {mutate, isPending, isError, error} = usePostMutation(
    API_ENDPOINTS.LOGIN,
    successHandler,
  );

  function submitHandler() {
    if (!validateForm(formData, setValidationError) || isPending) {
      return;
    }
    mutate({
      payload: {username: formData.username, password: formData.password},
    });
  }

  async function successHandler(response) {
    setValidationError({username: false, password: false});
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
                <LabelInputField
                  onChangeText={text => handleInputChange('username', text)}
                  label="Your Username"
                  placeholder="username"
                  placeholderTextColor={COLORS.LIGHT_GREY}
                  value={formData.username}
                  labelStyle={styles.label}
                  style={styles.input}
                  isError={validationError.username}
                />
                <LabelPassword
                  onChangeText={text => handleInputChange('password', text)}
                  label="Password"
                  placeholder="password"
                  placeholderTextColor={COLORS.LIGHT_GREY}
                  value={formData.password}
                  labelStyle={styles.label}
                  style={styles.input}
                  isError={validationError.password}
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
                <Button
                  onPress={submitHandler}
                  isLoading={isPending}
                  contentContainerStyle={styles.buttonContent}
                  gradientColor={COLORS.BLUE_GRADIENT}>
                  <Text style={styles.buttonText}>Sign in</Text>
                </Button>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function validateForm(formData, setValidationError) {
  const formErrors = {
    username: !formData.username,
    password: !formData.password,
  };

  setValidationError(formErrors);
  return !Object.values(formErrors).some(Boolean);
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
  logo: {justifyContent: 'center', alignItems: 'center', height: 80},
  img: {width: '100%', resizeMode: 'contain'},
  gapLarge: {gap: hp(3)},
  titleMarginTop: {marginTop: 14},
  gapMedium: {gap: hp(2)},
  gapSmall: {gap: hp(1)},
  title: {
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    textAlign: 'center',
    fontFamily: FONTS.BOLD,
  },
  label: {color: COLORS.WHITE},
  input: {
    backgroundColor: COLORS.WHITE,
    borderWidth: 0,
    color: COLORS.BLACK,
    fontWeight: '400',
    paddingVertical: 12,
  },
  buttonContent: {paddingVertical: 15},
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '600', color: COLORS.WHITE},
});
