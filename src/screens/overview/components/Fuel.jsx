import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {Card} from './Card';

export function Fuel({fuel = 3}) {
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

  return (
    <Card heading="fuel">
      <View style={styles.container}>
        {maxCondition.map((_, idx) => (
          <Button
            key={`fuel-${idx}`}
            style={styles.btn}
            gradientColor={
              fuel < idx + 1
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
  fuel: PropTypes.number,
};
