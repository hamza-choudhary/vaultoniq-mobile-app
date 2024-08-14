import {Button} from '@common/components';
import {COLORS} from '@constants';
import {StyleSheet} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';

export function FloatingAddButton({...props}) {
  return (
    <Button
      gradientColor={COLORS.BLUE_GRADIENT}
      gradientStyle={styles.gradientContainer}
      contentContainerStyle={styles.contentContainer}
      style={styles.button}
      {...props}>
      <Entypo name="plus" color={COLORS.WHITE} size={26} />
    </Button>
  );
}

const styles = StyleSheet.create({
  gradientContainer: {borderRadius: 50, flex: 1, alignItems: 'center'},
  contentContainer: {flex: 1},
  button: {
    width: 60,
    height: 60,
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
});
