import {INTAKE} from '@actionTypes';
import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {Card} from './Card';

export function Fuel({intake, dispatch}) {
  const maxCondition = Array.from({length: 5});

  function renderText(idx) {
    let text = ' ';
    if (idx === 0) {
      text = 'E';
    } else if (idx === maxCondition.length - 1) {
      text = 'F';
    }
    return <Text style={styles.btnText}>{text}</Text>;
  }

  function pressHandler(value) {
    dispatch({type: INTAKE.FUEL_RESERVE, payload: +value});
  }

  return (
    <Card heading="fuel">
      <View style={styles.container}>
        {maxCondition.map((_, idx) => (
          <Button
            key={`fuel-${idx}`}
            onPress={() => pressHandler(idx + 1)}
            style={styles.btn}
            gradientColor={
              intake?.fuel_reserve < idx + 1
                ? COLORS.BAR_BLACK_GRADIENT
                : COLORS.BAR_GREEN_GRADIENT
            }>
            {renderText(idx)}
          </Button>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 10},
  btn: {flex: 1},
  btnText: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    fontSize: FONT_SIZE.MEDIUM,
  },
});

Fuel.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
