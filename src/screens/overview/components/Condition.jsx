import {Button} from '@common/components';
import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Card} from './Card';

export function Condition({condition = 3}) {
  const maxCondition = Array.from({length: 5});

  return (
    <Card heading="condition">
      <View style={styles.container}>
        {maxCondition.map((item, idx) => (
          <Button
            key={`condition-${idx}`}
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
  condition: PropTypes.number,
};
