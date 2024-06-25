import {COLORS, ROUTES} from '@constants';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import InputItem from '../components/InputItem';
import {useRef} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppButton} from '@common/components';
import {usePostMutation} from '@services/networkRequestService';
import {API_ENDPOINTS} from '@services/apiEndPoints';

const ManualTime = ({
  setManualTime,
  time,
  STORAGE_KEY,
  setTime,
  taskId,
  mutate,
  isPending,
  setShowAlert,
  navigation,
  jobData,
}) => {
  const inputRefs = [useRef(), useRef(), useRef()];

  const handleInputChange = (number, index) => {
    const value = +number || 0;
    const baseValue = index === 'hours' ? 99 : 59;
    const newValue = Math.min(value, baseValue);

    setTime(prevTime => {
      const newTime = {
        ...prevTime,
        [index]: newValue.toString(),
      };

      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTime));

      return newTime;
    });
  };
  const handleContainerPress = () => {
    inputRefs[0].current.focus();
  };

  const handleSaveTimePress = () => {
    // save timer to session
    const date = new Date();
    const isoString = date.toISOString();
    setShowAlert(true);
    mutate({
      payload: {
        started_at: isoString,
      },
    });
  };

  console.log('manual me time: ', time);

  return (
    <View style={styles.manualContainer}>
      <TouchableOpacity
        style={styles.manualTimeContainer}
        onPress={handleContainerPress}>
        <InputItem
          value={time.hours}
          onChangeText={number => handleInputChange(number, 'hours')}
        />
        <Text style={styles.manualTimeSeparator}>:</Text>
        <InputItem
          value={time.minutes}
          onChangeText={number => handleInputChange(number, 'minutes')}
        />
        <Text style={styles.manualTimeSeparator}>:</Text>
        <InputItem
          value={time.seconds}
          onChangeText={number => handleInputChange(number, 'seconds')}
        />
      </TouchableOpacity>

      <AppButton
        btnText={'Save Time'}
        variant={'secondary'}
        isLoading={isPending}
        width={wp(97)}
        onPress={handleSaveTimePress}
      />

      <TouchableOpacity
        style={styles.resetBtn}
        onPress={() => setManualTime(false)}>
        <MCIcon name="clock-outline" size={20} color={COLORS.WHITE} />
        <Text style={styles.buttonText}>Go to automatic timer</Text>
      </TouchableOpacity>
      {(time.hours > 0 || time.minutes > 0 || time.seconds > 0) && (
        <AppButton
          btnText={'Proceed to Review'}
          width={wp(97)}
          onPress={() => {
            navigation.navigate(ROUTES.REVIEW, {
              jobData,
            });
          }}
        />
      )}
    </View>
  );
};

export default ManualTime;

const styles = StyleSheet.create({
  manualContainer: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1%',
    gap: 20,
  },
  manualTimeContainer: {
    backgroundColor: '#23242a',
    width: '100%',
    flexDirection: 'row',
    padding: '2%',
    borderRadius: 5,
  },

  manualTimeSeparator: {
    fontSize: hp(11),
    color: COLORS.WHITE,
  },

  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
