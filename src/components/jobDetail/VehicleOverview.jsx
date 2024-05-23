import PropTypes from 'prop-types';
import {Image, StyleSheet, Text, View} from 'react-native';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

VehicleOverview.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  vin: PropTypes.string,
  imgURI: PropTypes.string,
};

export default function VehicleOverview({roNumber, name, vin, imgURI}) {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={{uri: imgURI}} />
      {/* <Text style={styles.id}>{id?.toUpperCase()}</Text> */}
      <Text style={styles.id}>RO {roNumber}</Text>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.vin}>VIN: {vin?.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: hp(3),
    paddingHorizontal: hp(5),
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
    // width: 150,
    width: hp(16),
    height: hp(16),
    objectFit: 'cover',
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  id: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  name: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONTS.LIGHT,
    fontSize: FONT_SIZE.LARGE,
  },
  vin: {
    color: COLORS.DEFAULT_BORDER,
    fontFamily: FONTS.LIGHT,
    fontSize: FONT_SIZE.MEDIUM,
  },
});
