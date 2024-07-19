import {INTAKE} from '@actionTypes';
import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {Card} from './Card';

export function DriveStatus({intake, dispatch}) {
  let status = intake?.drive_status;
  if (intake?.drive_status !== 'True' && intake?.drive_status !== 'False') {
    status = null;
  }

  function pressHandler(driveStatus) {
    if (driveStatus) {
      dispatch({type: INTAKE.DRIVE_STATUS, payload: 'True'});
      return;
    }
    dispatch({type: INTAKE.DRIVE_STATUS, payload: 'False'});
  }

  return (
    <Card heading="drive status">
      <View style={styles.btnContainer}>
        <Button
          onPress={() => pressHandler(true)}
          style={styles.btn}
          gradientColor={
            status !== 'True'
              ? COLORS.BAR_BLACK_GRADIENT
              : COLORS.BAR_GREEN_GRADIENT
          }>
          <Text style={styles.btnText}>Drivable</Text>
        </Button>
        <Button
          onPress={() => pressHandler(false)}
          style={styles.btn}
          gradientColor={
            status !== 'False'
              ? COLORS.BAR_BLACK_GRADIENT
              : COLORS.BAR_GREEN_GRADIENT
          }>
          <Text style={styles.btnText}>Not Drivable</Text>
        </Button>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  btnText: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    fontSize: FONT_SIZE.MEDIUM,
  },
  btnContainer: {flexDirection: 'row', alignItems: 'center', gap: 10},
  btn: {flex: 1},
});

DriveStatus.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
