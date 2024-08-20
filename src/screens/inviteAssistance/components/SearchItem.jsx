import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export function SearchItem({item}) {
  const {first_name: firstName, last_name: lastName, email, id} = item;
  return (
    <View style={styles.item}>
      <View style={[styles.avatarContainer, styles.flex1]}>
        <View style={styles.avatar}>
          <Icon name="person-circle" size={50} color={COLORS.GREY} />
        </View>
        <View style={styles.flex1}>
          <Text style={styles.text}>
            {firstName} {lastName}
          </Text>
          <Text
            style={[styles.text, styles.textSecondary]}
            numberOfLines={3}
            ellipsizeMode="tail">
            {email}
          </Text>
        </View>
      </View>
      <Button
        gradientColor={COLORS.BLUE_GRADIENT}
        contentContainerStyle={styles.buttonContent}
        gradientStyle={styles.gradientStyle}>
        <Icon name="person-add-outline" color={COLORS.WHITE} size={20} />
        <Text style={styles.buttonText}>Invite</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {padding: 0},
  item: {
    flexDirection: 'row',
    marginVertical: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
    gap: 10,
  },
  avatarContainer: {gap: 10, flexDirection: 'row', alignItems: 'center'},
  avatar: {borderRadius: 99},
  name: {flexDirection: 'row', alignItems: 'center'},
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE_MD,
  },
  textSecondary: {color: COLORS.GREY},
  buttonText: {
    fontFamily: FONTS.BASE,
    fontWeight: '400',
    color: COLORS.WHITE,
  },
  buttonContent: {paddingVertical: 6, paddingHorizontal: 10, width: 90},
  gradientStyle: {borderRadius: 5},
  flex1: {flex: 1},
});

SearchItem.propTypes = {
  item: PropTypes.object,
};
