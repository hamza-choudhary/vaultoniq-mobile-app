import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {ROUTES} from '@constants/routes';
import {getStatusIconAndColor} from '@helpers';
import {useNavigation} from '@react-navigation/native';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export default function JobListItem({item}) {
  const {navigate} = useNavigation();

  const status = item?.tasks[0]?.severity;
  const {Icon, iconBackground} = getStatusIconAndColor(status);

  let description =
    item?.car?.year + ' ' + item?.car?.brand?.name + ' ' + item?.car?.model;

  description =
    description.length > 35
      ? description.substring(0, 35) + '...'
      : description;

  const typeOfJob = item?.tasks[0]?.step?.department;

  function pressHandler() {
    navigate(ROUTES.JOB_TOP_TABS, {
      screen: ROUTES.OVERVIEW,
      params: {
        taskId: item?.id,
      },
    });
  }

  return (
    <>
      <TouchableOpacity style={styles.card} onPress={pressHandler}>
        <View style={styles.body}>
          <View style={styles.cardHeading}>
            <Text style={styles.h1}>RO {item.ro_number}</Text>
            <Text style={styles.text}>{typeOfJob}</Text>
          </View>
          <Text style={styles.text}>{description}</Text>
        </View>
        {/* icon */}
        <View style={[styles.iconContainer, {backgroundColor: iconBackground}]}>
          {Icon}
        </View>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.BG_DARK,
    marginTop: 8,
    padding: 15,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
    borderWidth: 1,
  },
  body: {
    flex: 1,
    marginRight: 10,
  },
  cardHeading: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  h1: {
    color: 'white',
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
  },
  text: {
    color: COLORS.DEFAULT_BORDER,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  iconContainer: {
    backgroundColor: 'red',
    borderRadius: DEFAULT_BORDER_RADIUS,
    padding: hp(1.25),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

JobListItem.propTypes = {
  item: PropTypes.object,
  setBatchItems: PropTypes.func,
};
