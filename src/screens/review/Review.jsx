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
import Ionicons from 'react-native-vector-icons/Ionicons';
import FastImage from 'react-native-fast-image';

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

  const [jobTime, setJobTime] = useState('');
  const [jobNotes, setJobNotes] = useState('');
  const [jobImages, setJobImages] = useState(jobData?.images);
  const [showAllImages, setShowAllImages] = useState(false);

  const handleShowMoreImages = () => {
    setShowAllImages(true);
  };

  const handleShowLessImages = () => {
    setShowAllImages(false);
  };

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
              {jobImages
                .slice(0, showAllImages ? jobImages.length : 3)
                .map((item, index) => {
                  if (!showAllImages && index === 2 && jobImages.length > 3) {
                    return (
                      <TouchableOpacity
                        key={item.id}
                        onPress={handleShowMoreImages}>
                        <FastImage
                          style={styles.img}
                          source={{
                            uri: item.url,
                            priority: FastImage.priority.normal,
                          }}
                          resizeMode={FastImage.resizeMode.cover}>
                          <View style={styles.imgBackgroundOverlay}>
                            <Text style={styles.imgsCount}>
                              +{jobImages.length - 2}
                            </Text>
                          </View>
                        </FastImage>
                      </TouchableOpacity>
                    );
                  }

                  return (
                    <FastImage
                      key={item.id}
                      style={styles.img}
                      source={{
                        uri: item.url,
                        priority: FastImage.priority.normal,
                      }}
                      resizeMode={FastImage.resizeMode.cover}
                    />
                  );
                })}
            </View>

            {showAllImages && (
              <TouchableOpacity
                onPress={handleShowLessImages}
                style={styles.showLessButton}>
                <Text style={styles.showLessText}>Show Less</Text>
                <Ionicons name="chevron-up" size={hp(2)} color={COLORS.GRAY} />
              </TouchableOpacity>
            )}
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
    backgroundColor: COLORS.BG_BASE,
    padding: MID_SPACING,
  },
  sectionsContainer: {
    flex: 1,
    gap: hp('2.25%'),
  },
  sectionContainer: {
    gap: 10,
  },
  innerSectionText: {
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  innerSection: {
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: 7,
    backgroundColor: COLORS.BG_DARK,
    padding: hp('1.75%'),
    gap: 8,
  },
  notesText: {
    fontSize: FONT_SIZE.BASE,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
  },
  innerSectionTitle: {
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  innerSectionSubtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  innerSectionSubtitle: {
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    color: COLORS.DEFAULT_BORDER,
  },
  photosContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: wp(4.25),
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
  row: {
    justifyContent: 'space-between',
  },
  imageContainer: {
    flex: 1,
    margin: 5,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  moreText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  showLessButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  showLessText: {
    color: COLORS.GRAY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    textAlign: 'center',
  },
});
