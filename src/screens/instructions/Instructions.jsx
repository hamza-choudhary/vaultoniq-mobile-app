import {AppButton} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING} from '@constants';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialIcons';
const listIconSize = 16;
const listIconColor = COLORS.WHITE;
const listItems = [
  {
    key: '1',
    content: 'Take a photo of VIN number',
    icon: (
      <MCIcon name="information" size={listIconSize} color={listIconColor} />
    ),
  },
  {
    key: '2',
    content: 'Take a photo of damage from straight on',
    icon: <MCIcon name="camera" size={listIconSize} color={listIconColor} />,
  },
  {
    key: '3',
    content: 'Take a photo of damage from an angle',
    icon: <MCIcon name="camera" size={listIconSize} color={listIconColor} />,
  },
  {
    key: '4',
    content: 'Shoot a quick video',
    icon: <MCIcon name="video" size={listIconSize} color={listIconColor} />,
  },
  {
    key: '5',
    content: 'Add a few notes',
    icon: (
      <MCIcon
        name="pencil-box-multiple-outline"
        size={listIconSize}
        color={listIconColor}
      />
    ),
  },
  {
    key: '6',
    content: 'Hit submit to get your no-obligation auto repair estimate',
    icon: (
      <MCIcon
        name="checkbox-outline"
        size={listIconSize}
        color={listIconColor}
      />
    ),
  },
];

const ListItem = ({icon, content}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 10,
        alignItems: 'flex-start',
      }}>
      <View
        style={{
          backgroundColor: COLORS.PRIMARY,
          padding: '2%',
          borderRadius: 999,
        }}>
        {icon}
      </View>
      <Text
        style={{
          color: COLORS.WHITE,
          width: '90%',
          fontSize: FONT_SIZE.BASE,
          fontFamily: FONTS.BOLD,
        }}>
        {content}
      </Text>
    </View>
  );
};

export default function Instructions() {
  const navigation = useNavigation();

  const renderItem = ({item}) => {
    return <ListItem icon={item.icon} content={item.content} />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@assets/images/superior-auto-image-logo-new.png')}
        />
        <View style={styles.headerTitleContainer}>
          <Icon name="phonelink-ring" size={hp(3.25)} color={COLORS.WHITE} />
          <Text style={styles.headerTitle}> Virtual Estimator</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          The fastest way to get a free quote
        </Text>
      </View>
      <View style={styles.content}>
        {listItems.map(item => (
          <ListItem key={item.key} icon={item.icon} content={item.content} />
        ))}
      </View>
      <AppButton
        btnText={'Start now'}
        onPress={() => navigation.replace('CarPhotosScreen')}
        width={'100%'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BG_BASE,
    padding: hp(5),
    paddingHorizontal: MID_SPACING,
  },
  header: {
    gap: 10,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  headerTitle: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
  headerSubtitle: {
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 25,
  },
});
