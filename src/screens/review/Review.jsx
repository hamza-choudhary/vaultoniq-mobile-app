import {LoadingSpinner, NavigationButtons} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING} from '@constants';
import {ROUTES} from '@constants/routes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {useGetQuery, usePostMutation} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import React, {useEffect, useState} from 'react';
import {
  Alert,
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

const formatTime = value => (value < 10 ? `0${value}` : value);

export default function Review({route, navigation}) {
  const {jobData} = route.params;
  const taskId = jobData?.task_id;
  const jobId = jobData?.job_id;

  const {
    data: getData,
    isError: isGetError,
    isRefetching,
  } = useGetQuery(
    QUERY_KEYS.GET_WORK_SESSION(taskId),
    API_ENDPOINTS.GET_WORK_SESSION(taskId),
    {},
    {disableCaching: true},
  );

  const {
    mutate,
    data: postData,
    isError: postError,
    isPending,
  } = usePostMutation(API_ENDPOINTS.CREATE_WORK_SESSION(taskId), ({data}) => {
    //onSucess
    Alert.alert('Report Submitted');
    navigation.navigate(ROUTES.JOB_LIST);
  });

  console.log('session data on review: ', getData?.data);
  console.log('isRefetching: ', isRefetching);

  const [jobTime, setJobTime] = useState('');
  const [jobNotes, setJobNotes] = useState('');
  useEffect(() => {
    if (getData?.data?.results[0]?.notes) {
      const notesFromServer = getData?.data?.results[0]?.notes;
      setJobNotes(notesFromServer);
    } else {
      // Retrieve stored notes data when component mounts
      AsyncStorage.getItem(`notesData${jobId}`)
        .then(data => {
          if (data) {
            const storedNotes = JSON.parse(data);
            setJobNotes(storedNotes);
          }
        })
        .catch(error => console.error('Error retrieving data:', error));
    }
    // Retrieve stored timer data when component mounts
    AsyncStorage.getItem(`timerData${jobData?.job_id}`)
      .then(data => {
        if (data) {
          const storedTime = JSON.parse(data);
          setJobTime(storedTime);
        }
      })
      .catch(error => console.error('Error retrieving data:', error));
  }, [getData]);
  const carYear = jobData?.car?.year;
  const carDetails = `${jobData?.car?.brand?.name} ${jobData?.car?.model}`;

  const handleSubmitReport = () => {
    const date = new Date();
    const isoString = date.toISOString();
    const formattedTimerTime = `${formatTime(jobTime?.hours)}:${formatTime(
      jobTime?.minutes,
    )}:${formatTime(jobTime?.seconds)}`;
    mutate({
      payload: {
        started_at: isoString,
        finished_at: isoString,
        time_spent: formattedTimerTime,
        is_task_finished: true,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LoadingSpinner isLoading={isRefetching} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.sectionsContainer}>
          {/* Vehicle Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Vehicle</Text>
            <View style={styles.innerSection}>
              <Text style={styles.innerSectionTitle}>
                {carYear} {carDetails}
              </Text>
              <View style={styles.innerSectionSubtitleContainer}>
                <Text style={styles.innerSectionSubtitle}>Silver</Text>
                <Text style={styles.innerSectionSubtitle}>
                  RO # {jobData?.ro_number}
                </Text>
              </View>
            </View>
          </View>

          {/* Time Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Time</Text>
            <View style={styles.innerSection}>
              <Text style={styles.innerSectionText}>
                {formatTime(jobTime?.hours)}:{formatTime(jobTime?.minutes)}:
                {formatTime(jobTime?.seconds)}
              </Text>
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
          {jobNotes && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Notes</Text>
              <ScrollView style={[styles.innerSection]}>
                <Text style={styles.notesText}>{jobNotes}</Text>
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
      <NavigationButtons
        secondaryOnPress={() => navigation.goBack()}
        primaryOnPress={handleSubmitReport}
        primaryBtnText="Submit Report"
        isLoading={isPending}
      />
    </SafeAreaView>
  );
}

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
