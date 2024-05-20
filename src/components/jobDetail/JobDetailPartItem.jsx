import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

JobDetailPartItem.propTypes = {
  item: PropTypes.object,
};

export default function JobDetailPartItem({item}) {
  const [isShowDropdown, setIsShowDropdown] = useState(false);
  const {partNo, name, quantity, category, status} = item;

  let boxBackground = COLORS.YELLOW;
  if (category === 'cooling') {
    boxBackground = COLORS.BLUE;
  } else if (category === 'maintenance') {
    boxBackground = COLORS.RED;
  } else if (category === 'tools') {
    boxBackground = COLORS.GREEN;
  }

  return (
    <>
      <TouchableOpacity
        style={[styles.card]}
        onPress={() => setIsShowDropdown(prev => !prev)}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={[styles.text, isShowDropdown && styles.h2]}>
              {name}
            </Text>
            <View style={styles.status}>
              <Text style={styles.textDim}>{status}</Text>
              <View style={[styles.box, {backgroundColor: boxBackground}]} />
            </View>
          </View>
          {isShowDropdown && (
            <View style={styles.content}>
              <View style={styles.detail}>
                <Text style={styles.textDim}>Part No.</Text>
                <Text style={styles.textDim}>Quantity</Text>
                <Text style={styles.textDim}>Category</Text>
              </View>
              <View style={styles.detail}>
                <Text style={styles.text}>{partNo}</Text>
                <Text style={styles.text}>{quantity}</Text>
                <Text style={styles.text}>{category}</Text>
              </View>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.JOB_LIST_CARD_BG,
    paddingVertical: hp(1.6),
    // paddingHorizontal: hp(1.6),
    borderTopWidth: 1,
    borderTopColor: COLORS.DEFAULT_BORDER,
  },
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  status: {
    display: 'flex',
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
    display: 'flex',
    flexDirection: 'row',
    gap: 10,
  },
  h2: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    flexWrap: 'wrap',
    flex: 1,
  },
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    flexWrap: 'wrap',
    flex: 1,
  },
  textDim: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
});
