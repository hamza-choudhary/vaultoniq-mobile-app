import PropTypes from 'prop-types';
import {Image, StyleSheet, Text, View} from 'react-native';
import {COLORS, DEFAULT_BORDER_RADIUS} from '../../utils/ui-constants';

VehicleOverview.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  vin: PropTypes.string,
  imgURI: PropTypes.string,
};

export default function VehicleOverview({id, name, vin, imgURI}) {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={{uri: imgURI}} />
      <Text style={styles.id}>{id.toUpperCase()}</Text>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.vin}>VIN: {vin.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 25,
    paddingHorizontal: 35,
    backgroundColor: COLORS.BLACK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: '#424448',
    borderWidth: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  id: {
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: 24,
  },
  name: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: '200',
    fontSize: 21,
  },
  vin: {},
});
