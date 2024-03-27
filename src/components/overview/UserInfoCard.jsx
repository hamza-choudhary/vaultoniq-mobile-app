import PropTypes from 'prop-types';
import {View} from 'react-native';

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
    <View>
      <View>icon</View>
      <View></View>
    </View>
  );
}
