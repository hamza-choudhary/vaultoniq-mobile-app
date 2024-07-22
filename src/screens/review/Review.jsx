import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {useNavigation} from '@react-navigation/native';
import {Button} from 'common/components';
import PropTypes from 'prop-types';
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Notes} from './components/Notes';
import {Photos} from './components/Photos';
import {Time} from './components/Time';
import {Vehicle} from './components/Vehicle';

export default function Review({route}) {
  const navigation = useNavigation();
  const {job, time} = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Vehicle vehicle={job.car} roNumber={job.ro_number} />
        <Time time={time} />
        <Photos photos={job.images} />
        <Notes notes="hello world" />
        <View style={styles.btnContainer}>
          <Button
            style={styles.resetBtn}
            onPress={() => navigation.goBack()}
            gradientColor={[COLORS.BG_BASE, COLORS.BG_BASE]}>
            <View style={styles.txtContainer}>
              <AntDesign name="left" color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>Back</Text>
            </View>
          </Button>
          <Button style={styles.actionBtn} gradientColor={COLORS.BLUE_GRADIENT}>
            <Text style={styles.btnTxt}>submit report</Text>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {backgroundColor: COLORS.BLACK, flex: 1},
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'column',
  },
  btnContainer: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: hp(2),
  },
  actionBtn: {flex: 1},
  resetBtn: {flex: 0.6},
  gradient: {borderRadius: DEFAULT_BORDER_RADIUS},
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
    textTransform: 'capitalize',
  },
  txtContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

Review.propTypes = {
  time: PropTypes.number,
  route: PropTypes.object,
};
