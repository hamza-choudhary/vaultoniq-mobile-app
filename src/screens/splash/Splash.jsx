import {useAuth} from '@common/hooks';
import {COLORS, ROUTES} from '@constants';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {useEffect} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function Splash() {
  const {isLoggedIn} = useAuth();

  const navigation = useNavigation();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isLoggedIn) {
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{name: ROUTES.LOGIN}],
          }),
        );
      }
    }, 3000);

    return () => clearTimeout(timeout);
  }, [isLoggedIn, navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require('@assets/images/vaultoniq_logo_full.png')}
        style={styles.logoImg}
      />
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
  logoImg: {
    width: wp('75%'),
    objectFit: 'contain',
  },
});
