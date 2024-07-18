import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';

export function SaveData() {
  return (
    <Button gradientColor={COLORS.BLUE_GRADIENT}>
      <Text style={styles.text}>Save</Text>
    </Button>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: FONTS.BASE,
    fontWeight: '700',
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
  },
});

SaveData.propTypes = {
  condition: PropTypes.number,
};
