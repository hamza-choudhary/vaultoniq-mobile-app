import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Notes} from './components/Notes';
import {Photos} from './components/Photos';
import {Time} from './components/Time';
import {Vehicle} from './components/Vehicle';

const PHOTOS_DATA = [
  {
    id: 1,
    url: 'https://cdn.motor1.com/images/mgl/NGGZon/s3/koenigsegg-gemera.jpg',
  },
  {
    id: 2,
    url: 'https://imageio.forbes.com/specials-images/imageserve/5d35eacaf1176b0008974b54/0x0.jpg?format=jpg&crop=4560,2565,x790,y784,safe&height=600&width=1200&fit=bounds',
  },
  {
    id: 3,
    url: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?cs=srgb&dl=pexels-pixabay-210019.jpg&fm=jpg',
  },
  {
    id: 4,
    url: 'https://carwow-uk-wp-3.imgix.net/18015-MC20BluInfinito-scaled-e1707920217641.jpg',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1628519592419-bf288f08cef5?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNwb3J0cyUyMGNhcnxlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    id: 11,
    url: 'https://cdn.motor1.com/images/mgl/NGGZon/s3/koenigsegg-gemera.jpg',
  },
  {
    id: 22,
    url: 'https://imageio.forbes.com/specials-images/imageserve/5d35eacaf1176b0008974b54/0x0.jpg?format=jpg&crop=4560,2565,x790,y784,safe&height=600&width=1200&fit=bounds',
  },
  {
    id: 32,
    url: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?cs=srgb&dl=pexels-pixabay-210019.jpg&fm=jpg',
  },
  {
    id: 42,
    url: 'https://carwow-uk-wp-3.imgix.net/18015-MC20BluInfinito-scaled-e1707920217641.jpg',
  },
  {
    id: 52,
    url: 'https://images.unsplash.com/photo-1628519592419-bf288f08cef5?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNwb3J0cyUyMGNhcnxlbnwwfHwwfHx8MA%3D%3D',
  },
];

export default function Review() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Vehicle />
        <Time />
        <Photos photos={PHOTOS_DATA} />
        <Notes />
      </ScrollView>
      <View style={styles.btnContainer}>
        <TouchableOpacity
          style={styles.resetBtn}
          // onPress={() => setShowManualTimer(false)}
        >
          <View style={styles.txtContainer}>
            <AntDesign name="left" color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>Back</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={COLORS.BLUE_GRADIENT}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Text style={styles.btnTxt}>submit report</Text>
              {/* {isPending && ( */}
              <ActivityIndicator size="small" color={COLORS.WHITE} />
              {/* )} */}
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});
