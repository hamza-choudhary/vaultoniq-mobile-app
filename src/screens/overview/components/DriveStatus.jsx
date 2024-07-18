import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {Card} from './Card';

export function DriveStatus({driveStatus}) {
  return (
    <Card heading="drive status">
      <View style={styles.btnContainer}>
        <Button style={styles.btn}>
          <Text style={styles.btnText}>Drivable</Text>
        </Button>
        <Button style={styles.btn} gradientColor={COLORS.BAR_BLACK_GRADIENT}>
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
  driveStatus: PropTypes.bool,
};
