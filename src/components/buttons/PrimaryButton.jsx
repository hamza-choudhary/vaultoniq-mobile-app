import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';

PrimaryButton.propTypes = {
  title: PropTypes.string,
  style: PropTypes.object,
};

export default function PrimaryButton(props) {
  const {title, style, ...properties} = props;

  return (
    <TouchableOpacity style={[styles.button, style]} {...properties}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: '#3f6ca6',
  },
  text: {
    color: '#fff',
    paddingVertical: 16,
    // display: 'flex',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
});
