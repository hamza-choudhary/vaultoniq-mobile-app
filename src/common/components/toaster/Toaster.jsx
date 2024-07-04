import {COLORS, FONT_SIZE, FONTS, TOASTER} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import EntypoIcon from 'react-native-vector-icons/Entypo';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import IonIcons from 'react-native-vector-icons/Ionicons';
import OctIcon from 'react-native-vector-icons/Octicons';

export function ErrorToaster({message}) {
  return <Toaster message={message} type={TOASTER.ERROR} />;
}

export function WarningToaster({message}) {
  return <Toaster message={message} type={TOASTER.WARNING} />;
}

export function SuccessToaster({message}) {
  return <Toaster message={message} type={TOASTER.SUCCESS} />;
}
export function InfoToaster({message}) {
  return <Toaster message={message} type={TOASTER.INFO} />;
}

function Toaster({type, message}) {
  let Icon;
  let backgroundColor;
  if (type === TOASTER.ERROR) {
    Icon = <OctIcon name="x-circle-fill" size={26} color={COLORS.WHITE} />;
    backgroundColor = COLORS.TOASTER_RED;
  } else if (type === TOASTER.INFO) {
    Icon = (
      <EntypoIcon name="info-with-circle" size={26} color={COLORS.WHITE} />
    );
    backgroundColor = COLORS.TOASTER_BLUE;
  } else if (type === TOASTER.SUCCESS) {
    Icon = <IonIcons name="checkmark-circle" size={26} color={COLORS.WHITE} />;
    backgroundColor = COLORS.TOASTER_GREEN;
  } else if (type === TOASTER.WARNING) {
    Icon = (
      <FontAwesome6 name="circle-exclamation" size={26} color={COLORS.WHITE} />
    );
    backgroundColor = COLORS.TOASTER_YELLOW;
  }

  return (
    <View style={styles.toaster}>
      <View style={[styles.container, {backgroundColor}]}>
        <View style={styles.content}>
          {Icon}
          <View style={styles.message}>
            <Text style={styles.heading}>
              {type}
              {':  '}
              <Text style={styles.text}>{message}</Text>
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.btn} onPress={Toast.hide}>
          <EntypoIcon name="cross" size={20} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toaster: {
    width: '100%',
    paddingHorizontal: wp(3),
  },
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: wp(3),
    borderRadius: 5,
  },
  content: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
    alignItems: 'center',
  },
  message: {
    flex: 1,
    gap: 4,
  },
  heading: {
    fontFamily: FONTS.FONT_600,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
    paddingVertical: hp(1),
  },
  text: {
    fontFamily: FONTS.FONT_400,
    color: COLORS.WHITE,
  },
  btn: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
  },
});

Toaster.propTypes = {
  type: PropTypes.string,
  message: PropTypes.string,
};
SuccessToaster.propTypes = {
  message: PropTypes.string,
};
InfoToaster.propTypes = {
  message: PropTypes.string,
};
WarningToaster.propTypes = {
  message: PropTypes.string,
};
ErrorToaster.propTypes = {
  message: PropTypes.string,
};
