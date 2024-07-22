import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';

export function PhaseItem({item, isLastItem}) {
  return (
    <View style={styles.container}>
      <View style={styles.dotContainer}>
        <View style={styles.dot} />
        {!isLastItem && <View style={styles.lineBorder} />}
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.h2}>hello</Text>
        <View style={styles.gap2}>
          <View style={styles.textContainer}>
            <Text style={styles.text}>Fri, 2343</Text>
            <Text style={styles.text}>original</Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={[styles.text, styles.textLight]}>Fri, 2343</Text>
            <Text style={[styles.text, styles.textLight]}>Actual</Text>
          </View>
        </View>
        <View style={styles.separator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 15},
  dotContainer: {alignItems: 'center', overflow: 'hidden'},
  dot: {width: 16, height: 16, backgroundColor: COLORS.GREEN, borderRadius: 40},
  lineBorder: {
    flex: 1,
    height: 2,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    borderStyle: 'dashed',
    borderRadius: 0.01,
  },
  contentContainer: {gap: 8, flex: 1},
  h2: {
    fontFamily: FONTS.FONT_600,
    fontWeight: '600',
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
  },
  textContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.GREY},
  textLight: {color: COLORS.LIGHT_GREY},
  separator: {
    borderBottomColor: COLORS.GREY,
    borderBottomWidth: 1,
    marginTop: 6,
    marginBottom: 12,
  },
  gap2: {gap: 3},
});

PhaseItem.propTypes = {
  item: PropTypes.object,
  isLastItem: PropTypes.bool,
};
