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

  // const jobImages = [
  //   {
  //     id: 1,
  //     url: 'https://www.libertycarz.com/_next/image/?url=%2Fimages%2Fcars-shooting-angles%2F1-front-side.jpg&w=1920&q=75',
  //   },
  //   {
  //     id: 2,
  //     url: 'https://source.roboflow.com/Rz923hNfUNW71jT3hlKSb0hPdrs2/uiAJW27uCDugi0J31zVt/original.jpg',
  //   },
  //   {
  //     id: 3,
  //     url: 'https://neural.love/cdn/ai-photostock/1eefeb58-fb4e-6842-80b8-39d7308a9653/0.jpg?Expires=1722470399&Signature=1SC8geZT~sGHJKfsA1xvySLGG0Queq8nDnSa5vHo3aobhyrNaGwMjBfgmQVc9g7IX8ZlcwBbbWkoeeIa~r7Oyp69U8XbR27JJDmihM9Y5ETWrHNXibeHIDBhavkShMQ1ApuPTBFRaIsgfMqyv0U7Kk~eopFBzNxmGTPnUs2FGlfUrSkVP8UTUf-MxqTQSRh6C3Bg8guJYt5OF1N0HIaBlJmBzq-CRZBDckEvEhN2-AGy~qETp25HratiLNhYY3IhsOkfsJ3wXUVLy5RALeTycTIOVGygW8a3OthZKV6q88udaFJymuljm9hiE3-zz5sJcg7DxA0PovZ-pOFCJwrCAQ__&Key-Pair-Id=K2RFTOXRBNSROX',
  //   },
  //   {
  //     id: 4,
  //     url: 'https://neural.love/cdn/ai-photostock/1eefe727-f13e-6daa-bd4c-8f3767589bdb/0.jpg?Expires=1722470399&Signature=G-8I7RMMRSuTIM4GT3P7fuGpfPe2ZAPKGF-SfSVSInPtFq79PlcULRbxIslvSl8IcxnW6o8Wc4Txg2ZsteDzA1kB2IZOl4~GXO5W4VO04041caCLxpccQc3U5u~fVdBvRQkeTDxCC9erv16EcpGZX4~REGnxU~yzJcEy7atUkhetyj-c2SfyNFugILCUddUOtZv413TV9zqLkJsxFAHlprPt9IVuFf5S~oYWsv4CKpXp~Evbr5P7KT06perUMLm5ld3bKxQbfAMlj9J6eX7A1MirizunuGEHS844-zS0IPeLeFc17vw1JmjusDueF2jJA7j9cO394K24n3gLeJ7BVg__&Key-Pair-Id=K2RFTOXRBNSROX',
  //   },
  //   {
  //     id: 5,
  //     url: 'https://farm4.staticflickr.com/3816/12593463593_9ef498bcc7_b.jpg',
  //   },
  //   {
  //     id: 6,
  //     url: 'https://thumbs.dreamstime.com/b/car-accident-road-30775166.jpg',
  //   },
  //   {
  //     id: 7,
  //     url: 'https://mileylegal.com/wp-content/uploads/2021/09/car-accident-highway-cropped-1.png',
  //   },
  //   {
  //     id: 8,
  //     url: 'https://media.npr.org/assets/img/2021/06/08/20210607_184450-2e240569e1dc66bcff31f74bc88fb1d5c301686b.jpg',
  //   },
  //   {
  //     id: 9,
  //     url: 'https://www.supercars.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fxd502h20t7lh%2F5blO0ewd79dwZpx5le4IRi%2F9b7da960dca632c722d9d39d1a26624e%2FEV-12-21-MH7_5618-Edit.jpeg&w=3840&q=100',
  //   },
  //   {
  //     id: 10,
  //     url: 'https://go_service.aieasypic.com/?url=https%3A%2F%2Fimage.civitai.com%2FxG1nkqKTMzGDvpLrqFT7WA%2Ff3eb775c-fdec-4822-a514-ec4f60c64310%2Fwidth%3D600%2F930826.jpeg&type=jpeg&width=512&quality=80',
  //   },
  // ];

  console.log('jobImages: ', jobImages);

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
