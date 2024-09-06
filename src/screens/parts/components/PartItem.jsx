import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {findPartStatusColor} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export function PartItem({item}) {
  const [isShowDropdown, setIsShowDropdown] = useState(false);
  const {
    part_name: name,
    workflow_state: state,
    oem_part: partNo,
    quantity,
    estimated_arrival_date: arrivalDate,
    category = null,
    part_location: partLocation = '',
  } = item;

  const boxBackground = findPartStatusColor(state);

  return (
    <>
      <TouchableOpacity
        style={[styles.card]}
        onPress={() => setIsShowDropdown(prev => !prev)}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text
              style={[styles.text, isShowDropdown && styles.h2]}
              numberOfLines={isShowDropdown ? undefined : 1}
              ellipsizeMode={isShowDropdown ? undefined : 'tail'}>
              {name}
            </Text>
            <View style={styles.status}>
              <Text style={styles.textDim}>{state}</Text>
              <View style={[styles.box, {backgroundColor: boxBackground}]} />
            </View>
          </View>
          {isShowDropdown && (
            <>
              <View style={styles.content}>
                <View>
                  <Text style={styles.textDim}>Part No.</Text>
                  <Text style={styles.textDim}>Quantity</Text>
                  <Text style={styles.textDim}>Category</Text>
                  {partLocation && <Text style={styles.textDim}>Location</Text>}
                </View>
                <View>
                  <Text style={styles.text}>{partNo}</Text>
                  <Text style={styles.text}>{quantity}</Text>
                  <Text style={styles.text}>{category}</Text>
                  {partLocation && (
                    <Text style={styles.text}>{partLocation}</Text>
                  )}
                </View>
              </View>
              {arrivalDate && (
                <Text style={styles.date}>
                  Arrives <Text style={styles.text}>{arrivalDate}</Text>
                </Text>
              )}
            </>
          )}
        </View>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: hp(1.6),
    borderTopWidth: 1,
    borderColor: COLORS.GREY,
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  box: {
    width: wp(8.5),
    height: hp(4),
    borderRadius: 5,
  },
  content: {
    marginTop: 4,
    flexDirection: 'row',
    gap: 10,
  },
  h2: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
    flexWrap: 'wrap',
    flex: 1,
  },
  text: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    flexWrap: 'wrap',
    flex: 1,
  },
  textDim: {
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
  },
  date: {
    alignSelf: 'flex-end',
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
  },
});

PartItem.propTypes = {
  item: PropTypes.object,
};
