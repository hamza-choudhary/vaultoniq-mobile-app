import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../utils/ui-constants';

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
  subTitle,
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
        <Text style={styles.subTitle}>{subTitle}</Text>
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
  },
  title: {
    fontSize: 24,
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
  subTitle: {
    fontSize: 18,
  },
  borderBottom: {
    borderBottomColor: COLORS.TEXT_SECONDARY,
    borderBottomWidth: 1,
    paddingVertical: 15,
  },
});
