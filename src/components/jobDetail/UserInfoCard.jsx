import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

UserInfoCard.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
  contact: PropTypes.string,
  email: PropTypes.string,
  icon: PropTypes.any,
  borderBottom: PropTypes.bool,
};

export default function UserInfoCard({
  title,
  insured,
  contact,
  email,
  icon,
  borderBottom = false,
}) {
  return (
    <View style={[styles.card, borderBottom && styles.borderBottom]}>
      <View>{icon}</View>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subTitle}>
          Owner {insured ? ' - Insured' : ' - Not insured'}
        </Text>
        <Text style={[styles.normalTxt, {marginTop: 5}]}>{contact}</Text>
        <Text style={styles.normalTxt}>{email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    display: 'flex',
    flexDirection: 'row',
    gap: 14,
  },
  normalTxt: {
    color: COLORS.TEXT_SECONDARY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  title: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  subTitle: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
  borderBottom: {
    borderBottomColor: COLORS.TEXT_SECONDARY,
    borderBottomWidth: 1,
    paddingVertical: 15,
  },
});
