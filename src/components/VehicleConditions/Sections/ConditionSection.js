import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import VehicleConditionsWrappper from '../VehicleConditionsWrappper';
import {COLORS, MID_BORDER_RADIUS} from '../../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/FontAwesome';

const ConditionSection = ({condition, setCondition}) => {
  const maxRating = 5;
  return (
    <VehicleConditionsWrappper headerTitle={'Condition'}>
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
    </VehicleConditionsWrappper>
  );
};

export default ConditionSection;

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
