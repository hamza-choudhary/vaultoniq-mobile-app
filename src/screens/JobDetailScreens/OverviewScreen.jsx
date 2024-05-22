import {SafeAreaView, StyleSheet, View, Text, ScrollView} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import UserInfoCard from '../../components/jobDetail/UserInfoCard';
import VehicleOverview from '../../components/jobDetail/VehicleOverview';
import {COLORS, FONT_SIZE, FONTS, XSM_SPACING} from '../../utils/ui-constants';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getJobDetailsRequest,
  getJobListDetails,
} from '../../api/jobList/jobList';
import axios from 'axios';
import {useEffect, useState} from 'react';
import VehicleConditions from './VehicleConditions';

export default function OverviewScreen({route}) {
  const DUMMY_DATA = {
    id: 'ro 18398',
    name: '2016 Jeep Grand Cherokee Limited RWD 4d utv',
    imgURI:
      'https://images.unsplash.com/photo-1441148345475-03a2e82f9719?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    vin: 'ic4re2343284',
  };

  const [jobDetails, setJobDetails] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const {taskId} = route.params;
  console.log('task id: ', taskId);

  useEffect(() => {
    const source = axios.CancelToken.source();

    (async () => {
      setIsLoading(true);
      console.log('inside of API Call function');
      try {
        const response = await getJobDetailsRequest(taskId, source.token);
        console.log('res.data: ', response.data);
        setJobDetails(response.data);
        setError(null);
        setIsLoading(false);
      } catch (catchError) {
        setError(catchError.message);
        setIsLoading(false);
      }
    })();

    return () => {
      source.cancel('JobList unmounted');
    };
  }, [taskId]);

  console.log('job details: ', jobDetails);

  const Icon1 = <Fontisto name="person" color={COLORS.WHITE} size={30} />;
  const Icon2 = <Octicons name="shield-check" color={COLORS.WHITE} size={30} />;
  const Icon3 = (
    <Entypo name="circle-with-plus" color={COLORS.WHITE} size={30} />
  );

  if (isLoading) return <Text>Loading...</Text>;
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.contentWrapper}>
          <VehicleOverview
            roNumber={jobDetails?.ro_number}
            name={`${jobDetails?.car?.year} ${jobDetails?.car?.brand?.name} ${jobDetails?.car?.model}`}
            imgURI={
              jobDetails?.cover_photo
                ? jobDetails?.cover_photo
                : DUMMY_DATA.imgURI
            }
            vin={jobDetails?.car?.vin}
          />
          <View style={styles.userInfoCard}>
            <UserInfoCard
              title={jobDetails?.owner?.full_name}
              insured={jobDetails?.owner?.adjuster_data ? true : false}
              contact={jobDetails?.owner?.phone}
              email={jobDetails?.owner?.email}
              borderBottom={true}
              icon={Icon1}
            />
            <UserInfoCard
              title={jobDetails?.owner?.adjuster_data?.insurance_company}
              subTitle={jobDetails?.owner?.adjuster_data?.phone_number}
              contact={jobDetails?.owner?.adjuster_data?.full_name}
              email={jobDetails?.owner?.adjuster_data?.email}
              icon={Icon2}
            />
          </View>
        </View>
        <View style={styles.photoBtn}>
          <PrimaryButton title="Photos" icon={Icon3} />
        </View>
        <VehicleConditions />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  container: {
    paddingHorizontal: XSM_SPACING,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
  },
  contentWrapper: {
    flex: 1,
  },
  userInfoCard: {
    display: 'flex',
    gap: 15,
  },
  photoBtn: {
    marginVertical: hp(5),
    paddingHorizontal: wp(20),
  },
});
