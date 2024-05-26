import {COLORS, MID_BORDER_RADIUS} from '@constants';
import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MIcon from 'react-native-vector-icons/MaterialIcons';

export function ImageContainer({onPress, imageUrl}) {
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
}

const styles = StyleSheet.create({
  licensePlateImageContainer: {
    flex: 0.3,
    borderRadius: MID_BORDER_RADIUS,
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
