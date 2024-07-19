import {INTAKE} from '@actionTypes';
import {Button} from '@common/components';
import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Card} from './Card';

export function Condition({intake, dispatch}) {
  const maxCondition = Array.from({length: 5});
  const condition = intake?.condition;

  function pressHandler(value) {
    dispatch({type: INTAKE.CONDITION, payload: +value});
  }

  return (
    <Card heading="condition">
      <View style={styles.container}>
        {maxCondition.map((item, idx) => (
          <Button
            key={`condition-${idx}`}
            onPress={() => pressHandler(idx + 1)}
            style={styles.btn}
            gradientColor={
              condition < idx + 1
                ? COLORS.BAR_BLACK_GRADIENT
                : COLORS.BAR_GREEN_GRADIENT
            }>
            <Icon name="star" size={20} color={COLORS.WHITE} />
          </Button>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 10},
  btn: {flex: 1},
});

Condition.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
