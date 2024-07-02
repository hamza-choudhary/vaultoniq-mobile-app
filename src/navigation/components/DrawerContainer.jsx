import {COLORS} from '@constants';
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import {useAuth} from '@common/hooks';
import {StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function DrawerContainer(props) {
  const {logout} = useAuth();

  return (
    <DrawerContentScrollView
      scrollEnabled={false}
      contentContainerStyle={styles.container}
      {...props}>
      <DrawerItemList {...props} />
      <DrawerItem
        style={styles.logoutContainer}
        icon={LogoutIcon}
        label="Logout"
        labelStyle={styles.label}
        onPress={logout}
      />
    </DrawerContentScrollView>
  );
}

function LogoutIcon() {
  return <Icon name="logout" size={24} color={COLORS.LIGHT_GREY} />;
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.BG_BASE,
  },
  logoutContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  label: {
    color: COLORS.LIGHT_GREY,
  },
});
