import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

PrimaryButton.propTypes = {
  title: PropTypes.string,
};

export default function PrimaryButton(props) {
  const {title, ...properties} = props;

  return (
    <TouchableOpacity style={styles.button} {...properties}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    backgroundColor: 'blue',
  },
  text: {
    color: '#fff',
    paddingVertical: 16,
    display: 'flex',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
});
