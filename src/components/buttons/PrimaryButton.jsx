import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';

PrimaryButton.propTypes = {
  title: PropTypes.string,
  style: PropTypes.object,
  icon: PropTypes.any,
};

export default function PrimaryButton(props) {
  const {title, style, icon, ...properties} = props;

  return (
    <TouchableOpacity style={[styles.button, style]} {...properties}>
      <View style={styles.innerBtn}>
        {icon}
        <Text style={styles.text}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: '#3f6ca6',
    // display: 'f/lex',
    // width: '100%',
  },
  text: {
    color: '#fff',
    paddingVertical: 16,
    // display: 'flex',
    textAlign: 'center',
    fontWeight: '300',
    fontSize: 20,
  },
  innerBtn: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
});
