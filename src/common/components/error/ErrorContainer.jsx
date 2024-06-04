import {COLORS, MESSAGES, XSM_SPACING} from '@constants';
import PropTypes from 'prop-types';
import {SafeAreaView, StyleSheet} from 'react-native';
import {ErrorMessage} from '../messages/ErrorMessage';

export function ErrorContainer({message}) {
  return (
    <SafeAreaView style={styles.container}>
      <ErrorMessage message={message ?? MESSAGES.ERRORS.API} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: XSM_SPACING,
    backgroundColor: COLORS.BG_BASE,
    flex: 1,
    paddingVertical: 10,
  },
});

ErrorContainer.propTypes = {
  message: PropTypes.string,
};
