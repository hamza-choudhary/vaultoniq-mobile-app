import React from 'react';
import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import NavigationButtons from '../../components/NavigationButtons';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING} from '../../utils/ui-constants';

const ReviewScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.sectionsContainer}>
        {/* Vehicle Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Vehicle</Text>
          <View style={styles.innerSection}>
            <Text style={styles.innerSectionTitle}>2023 Nissan Pathfinder</Text>
            <View style={styles.innerSectionSubtitleContainer}>
              <Text style={styles.innerSectionSubtitle}>Silver</Text>
              <Text style={styles.innerSectionSubtitle}>RO # SF-3294113</Text>
            </View>
          </View>
        </View>

        {/* Time Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Time</Text>
          <View style={styles.innerSection}>
            <Text style={styles.innerSectionText}>02:46:58</Text>
          </View>
        </View>

        {/* Photos Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Photos</Text>
          <View style={styles.photosContainer}>
            <TouchableOpacity>
              <Image
                style={styles.img}
                source={{
                  uri: 'https://thumbs.dreamstime.com/b/car-accident-road-30775166.jpg',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image
                style={styles.img}
                source={{
                  uri: 'https://mileylegal.com/wp-content/uploads/2021/09/car-accident-highway-cropped-1.png',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <ImageBackground
                style={styles.img}
                resizeMode="cover"
                source={{
                  uri: 'https://media.npr.org/assets/img/2021/06/08/20210607_184450-2e240569e1dc66bcff31f74bc88fb1d5c301686b.jpg',
                }}>
                <View style={styles.imgBackgroundOverlay}>
                  <Text style={styles.imgsCount}>+23</Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notes Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Notes</Text>
          <ScrollView style={[styles.innerSection, {maxHeight: hp('17%')}]}>
            <Text style={styles.notesText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
              {/* must add new line, else cuts off the last line */}
              {'\n'}
            </Text>
          </ScrollView>
        </View>
      </View>

      <NavigationButtons primaryBtnText="Submit Report" />
    </SafeAreaView>
  );
};

export default ReviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: "center",
    // justifyContent: "center",
    backgroundColor: COLORS.BG_BASE,
    padding: MID_SPACING,
    // padding: '5%',
  },

  sectionsContainer: {
    flex: 1,
    gap: hp('2.25%'),
  },

  sectionContainer: {
    gap: 10,
  },
  innerSectionText: {
    // fontSize: hp('2.75%'),
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BASE,
    // fontSize: 22,
    color: COLORS.WHITE,
  },
  sectionTitle: {
    // fontSize: hp('2.25%'),
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BOLD,
    // fontSize: 22,
    color: COLORS.WHITE,
    // fontWeight: 'bold',
  },
  innerSection: {
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: 7,
    backgroundColor: COLORS.BG_DARK,
    padding: hp('1.75%'),
    paddingBottom: hp(1.2),
    // padding: '4%',
    gap: 8,
  },
  notesText: {
    // fontSize: hp('2%'),
    fontSize: FONT_SIZE.BASE,
    fontFamily: FONTS.BASE,
    // fontSize: 20,
    color: COLORS.WHITE,
  },
  innerSectionTitle: {
    // fontSize: hp('2.25%'),
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BOLD,
    // fontSize: 20,
    // fontWeight: 'bold',
    color: COLORS.WHITE,
  },
  innerSectionSubtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  innerSectionSubtitle: {
    // fontSize: hp('2%'),
    // fontSize: 16,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    color: COLORS.DEFAULT_BORDER,
  },

  photosContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // gap: 10,
  },
  img: {
    width: wp(27),
    height: wp(27),
    objectFit: 'cover',
    borderRadius: hp(0.5),
  },
  imgBackgroundOverlay: {
    flex: 1,
    backgroundColor: 'rgba(68, 68, 68, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgsCount: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
  },
});
