import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS, MID_BORDER_RADIUS} from '../../utils/ui-constants';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MIcon from 'react-native-vector-icons/MaterialIcons';

const ImageContainer = ({onPress, imageUrl}) => {
  return (
    <View style={styles.licensePlateImageContainer}>
      <TouchableOpacity
        onPress={onPress}
        style={styles.licensePlateAddImageBtn}>
        {!imageUrl && (
          <MIcon name="add-circle" size={hp('3.5')} color={COLORS.WHITE} />
        )}
        {imageUrl && (
          <Image source={{uri: imageUrl}} style={styles.licensePlateImage} />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ImageContainer;

const styles = StyleSheet.create({
  licensePlateImageContainer: {
    flex: 0.3,
    borderRadius: MID_BORDER_RADIUS,
    // backgroundColor: 'teal',
  },
  licensePlateImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  licensePlateAddImageBtn: {
    width: '100%',
    height: wp('23%'),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: MID_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
