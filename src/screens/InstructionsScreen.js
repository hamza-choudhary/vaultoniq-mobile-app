import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AppButton from '../common/components/buttons/appBtn/AppButton';
import {COLORS, FONT_SIZE, FONTS} from '../constants/ui';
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
          // fontWeight: '800',
          // fontSize: 16,
        }}>
        {content}
      </Text>
    </View>
  );
};

const InstructionsScreen = () => {
  const navigation = useNavigation();
  // useEffect(() => {
  //   setTimeout(() => {
  //     navigation.replace('CarPhotosScreen');
  //   }, 3000);
  // }, []);

  const renderItem = ({item}) => {
    return <ListItem icon={item.icon} content={item.content} />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          // style={{width: '100%', height: '50%', objectFit: 'contain'}}
          source={require('../assets/superior-auto-image-logo-new.png')}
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
        {/* <FlatList
          data={listItems}
          renderItem={renderItem}
          keyExtractor={item => item.key}
        /> */}
        {listItems.map(item => (
          <ListItem key={item.key} icon={item.icon} content={item.content} />
        ))}
      </View>
      <AppButton
        btnText={'Start now'}
        onPress={() => navigation.replace('CarPhotosScreen')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BG_BASE,
    padding: '10%',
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
    // fontSize: 24,
    // fontWeight: '600',
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
  headerSubtitle: {
    // fontSize: 18,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    // alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
  },
});

export default InstructionsScreen;
