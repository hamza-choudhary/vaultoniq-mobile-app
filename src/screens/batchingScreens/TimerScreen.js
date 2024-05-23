import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {COLORS} from '../../utils/ui-constants';
import Fa6Icon from 'react-native-vector-icons/FontAwesome6';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import NavigationButtons from '../../components/NavigationButtons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const STORAGE_KEY = 'timerData';

const InputItem = ({value, onChangeText}) => {
  return (
    <TextInput
      keyboardType={'numeric'}
      defaultValue={'00'}
      value={value}
      style={styles.manualTimeInput}
      onChangeText={onChangeText}
    />
  );
};

const Fa6IconComponent = ({name}) => {
  return <Fa6Icon name={name} size={20} color={'#fff'} />;
};

const TimerScreen = () => {
  const [time, setTime] = useState({hours: 0, minutes: 0, seconds: 0});
  const [isRunning, setIsRunning] = useState(false);
  const [initialTime, setInitialTime] = useState(null);
  const [manualTime, setManualTime] = useState(false);
  const inputRefs = [useRef(), useRef(), useRef()];

  const handleInputChange = (number, index) => {
    // console.log('typeof number === ', typeof number);
    // console.log('number ki length === ', number.length);
    // console.log(`time[${index}].length === `, time[index].length);

    // if (time[index].length === 2) {
    //   console.log('number ki length greater than 2 === ', number.length);
    //   return;
    // }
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
    setInputIndex(0);
  };

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => {
          const newSeconds = +prevTime.seconds + 1;
          const newMinutes = +prevTime.minutes + Math.floor(newSeconds / 60);
          const newHours = +prevTime.hours + Math.floor(newMinutes / 60);

          const updatedTime = {
            hours: (newHours % 24).toString(),
            minutes: (newMinutes % 60).toString(),
            seconds: (newSeconds % 60).toString(),
          };

          // Save to AsyncStorage on every second update
          AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTime));

          return updatedTime;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = value => (value < 10 ? `0${value}` : value);

  const handleStartStop = () => {
    if (!isRunning) {
      setInitialTime(time);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime({hours: '00', minutes: '00', seconds: '00'});
    AsyncStorage.removeItem(STORAGE_KEY); // Remove stored timer data on reset
  };

  useEffect(() => {
    // Retrieve stored timer data when component mounts
    AsyncStorage.getItem(STORAGE_KEY)
      .then(data => {
        if (data) {
          const storedTime = JSON.parse(data);
          setTime(storedTime);
        }
      })
      .catch(error => console.error('Error retrieving data:', error));
  }, []);

  if (manualTime)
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
      </View>
    );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenContentCntainer}>
        <Text style={styles.timerText}>
          {formatTime(time.hours)}:{formatTime(time.minutes)}:
          {formatTime(time.seconds)}
        </Text>
        <View style={styles.primaryBtnsContainer}>
          {!isRunning &&
            time.hours !== '00' &&
            time.minutes !== '00' &&
            time.seconds !== '00' && (
              <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
                <Fa6IconComponent name={'arrow-rotate-left'} />
                <Text style={styles.buttonText}>Reset</Text>
              </TouchableOpacity>
            )}
          <TouchableOpacity
            onPress={handleStartStop}
            style={[styles.startBtn, isRunning && styles.stopBtn]}>
            <Fa6IconComponent name={isRunning ? 'stop' : 'play'} />
            <Text style={styles.buttonText}>
              {isRunning ? 'Stop' : 'Start'} Timer
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.resetBtn}
          onPress={() => setManualTime(true)}>
          <MCIcon name="square-edit-outline" size={20} color={COLORS.WHITE} />
          <Text style={styles.buttonText}>Enter time manually</Text>
        </TouchableOpacity>
      </View>

      {!isRunning &&
        (time.hours !== 0 || time.minutes !== 0 || time.seconds !== 0) && (
          <NavigationButtons />
        )}
    </SafeAreaView>
  );
};

export default TimerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenContentCntainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: '5%',
  },
  timerText: {
    // fontSize: 95,
    fontSize: hp(11),
    color: COLORS.WHITE,
  },
  primaryBtnsContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 20,
    alignItems: 'center',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  startBtn: {
    flex: 1,
    padding: '5%',
    backgroundColor: '#5d854a',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
  },
  stopBtn: {
    backgroundColor: '#9b2e28',
  },
  buttonText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },

  //manual time styles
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
  manualTimeInput: {
    // fontSize: 95,
    fontSize: hp(11),
    color: COLORS.WHITE,
    flex: 1,
  },
  manualTimeSeparator: {
    // fontSize: 95,
    fontSize: hp(11),
    color: COLORS.WHITE,
  },
});
