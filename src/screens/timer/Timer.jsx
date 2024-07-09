import {ErrorContainer, LoadingSpinner} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import {ManualTimer} from './components/ManualTimer';
import TimerActions from './components/TimerActions';
import {TimerDisplay} from './components/TimerDisplay';

export default function Timer() {
  const {data: job, isLoading, isError} = useJobData();
  const [showManualTimer, setShowManualTimer] = useState(false);

  if (isError) {
    return <ErrorContainer />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {showManualTimer ? (
        <ManualTimer setShowManualTimer={setShowManualTimer} />
      ) : (
        <>
          <TimerDisplay />
          <TimerActions />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => setShowManualTimer(true)}>
            <View style={styles.txtContainer}>
              <Feather name="edit" color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>Enter Time Manually</Text>
            </View>
          </TouchableOpacity>
        </>
      )}
      <LoadingSpinner isLoading={isLoading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    justifyContent: 'center',
    alignItems: 'center',
    gap: hp(3),
  },
  txtContainer: {
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    textTransform: 'capitalize',
  },
  btn: {
    width: '80%',
  },
});
