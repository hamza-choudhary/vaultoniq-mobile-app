import {useJobData} from '@common/hooks';
import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
// import FastImage from 'react-native-fast-image';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import {Card} from './Card';

export function Information() {
  const {data: job} = useJobData();
  const carName = `${job?.car?.year || ''} ${job?.car?.brand?.name || ''} ${
    job?.car?.model || ''
  }`;
  const isImage = !!job?.cover_photo;
  const isInsured = !!job?.owner?.adjuster_data;

  return (
    <>
      <Card>
        <View style={styles.container}>
          {isImage ? (
            <View/>
           // <FastImage
           //   source={{uri: job?.cover_photo}}
           //   style={styles.image}
           //   resizeMode={FastImage.resizeMode.cover}
           // />
          ) : (
            <Fontisto size={hp(16)} color={COLORS.GREY} name="car" />
          )}
          <Text style={styles.id}>RO {job?.ro_number || ''}</Text>
          <Text style={styles.name}>{carName}</Text>
          <Text style={styles.vin}>VIN: {job?.car?.vin || ''}</Text>
        </View>
      </Card>
      <View style={styles.userContainer}>
        <View style={styles.info}>
          <Fontisto name="person" color={COLORS.WHITE} size={30} />
          <View style={styles.content}>
            <Text style={styles.h1}>{job?.owner?.full_name || ''}</Text>
            <Text style={styles.h2}>
              Owner - {isInsured ? 'Insured' : 'not Insured'}
            </Text>
            <Text style={styles.text}>{job?.owner?.phone || ''}</Text>
            <Text style={styles.text}>{job?.owner?.email || ''}</Text>
          </View>
        </View>
        {isInsured && (
          <>
            <View style={styles.hr} />
            <View style={styles.info}>
              <Octicons name="shield-check" color={COLORS.WHITE} size={30} />
              <View style={styles.content}>
                <Text style={styles.h1}>
                  {job?.owner?.adjuster_data?.insurance_company || ''}
                </Text>
                <Text style={styles.h2}>CLAIM: {job?.owner?.claim || ''}</Text>
                <Text style={styles.text}>
                  {job?.owner?.adjuster_data?.full_name || ''}
                </Text>
                <Text style={styles.text}>
                  {job?.owner?.adjuster_data?.email || ''}
                </Text>
              </View>
            </View>
          </>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {justifyContent: 'center', alignItems: 'center', gap: 6},
  image: {
    width: hp(16),
    height: hp(16),
    objectFit: 'cover',
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  id: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  name: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONTS.LIGHT,
    fontSize: FONT_SIZE.LARGE,
  },
  vin: {
    color: COLORS.DEFAULT_BORDER,
    fontFamily: FONTS.LIGHT,
    fontSize: FONT_SIZE.MEDIUM,
    textTransform: 'uppercase',
  },
  userContainer: {padding: 10},
  info: {flexDirection: 'row', gap: 10},
  content: {flex: 1, gap: 4},
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    textTransform: 'capitalize',
  },
  h2: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    marginVertical: 5,
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.LIGHT_GREY},
  hr: {marginVertical: 20, borderTopColor: COLORS.GREY, borderTopWidth: 1},
});

Information.propTypes = {
  condition: PropTypes.number,
};
