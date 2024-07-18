import {COLORS, MID_BORDER_RADIUS} from '@constants';
import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/FontAwesome';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';

export function ConditionSection({condition, setCondition}) {
  const maxRating = 5;
  return (
    <VehicleConditionsWrapper headerTitle={'Condition'}>
      <View style={styles.conditionContainer}>
        {Array.from({length: maxRating}).map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setCondition(index + 1)}
            style={[
              styles.conditionStarContainer,
              index < condition && {backgroundColor: COLORS.GREEN},
            ]}>
            <Icon
              name={'star'}
              size={hp('3%')}
              color={index < condition ? COLORS.WHITE : COLORS.DEFAULT_BORDER}
            />
          </TouchableOpacity>
        ))}
      </View>
    </VehicleConditionsWrapper>
  );
}

const styles = StyleSheet.create({
  conditionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  conditionStarContainer: {
    flex: 1,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
    padding: hp('1.75%'),
    borderRadius: MID_BORDER_RADIUS,
  },
});
