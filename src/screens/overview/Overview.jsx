import {ErrorMessage, LoadingSpinner} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MESSAGES, XSM_SPACING} from '@constants';
import PropTypes from 'prop-types';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import {UserInfoCard} from './components/UserInfoCard';
import {VehicleConditions} from './components/VehicleConditions';
import {VehicleOverview} from './components/VehicleOverview';
import {useEffect, useState} from 'react';

//FIXME: figure out why is it mounting 4 times
export default function Overview({route}) {
  const {isError, isLoading, data: jobDetails} = useJobData();

  const [vehicleConditionsImages, setVehicleConditionsImages] = useState([]);

  const defaultUri =
    'https://images.unsplash.com/photo-1441148345475-03a2e82f9719?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

  const Icon1 = <Fontisto name="person" color={COLORS.WHITE} size={30} />;
  const Icon2 = <Octicons name="shield-check" color={COLORS.WHITE} size={30} />;
  const Icon3 = (
    <Entypo name="circle-with-plus" color={COLORS.WHITE} size={30} />
  );

  console.log(
    'jobDetails images: ',
    JSON.stringify(jobDetails?.images, null, 2),
  );

  useEffect(() => {
    const desiredLabels = [
      'intake-license-plate',
      'intake-exterior',
      'intake-interior',
      'intake-odometer',
    ];
    const filteredImages = jobDetails?.images?.filter(img =>
      desiredLabels.includes(img?.label),
    );
    setVehicleConditionsImages(filteredImages);
  }, [jobDetails]);

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.jobs}>
          <ErrorMessage message={MESSAGES.ERRORS.API} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.contentWrapper}>
          <VehicleOverview
            roNumber={jobDetails?.ro_number}
            name={`${jobDetails?.car?.year} ${jobDetails?.car?.brand?.name} ${jobDetails?.car?.model}`}
            imgURI={
              jobDetails?.cover_photo ? jobDetails?.cover_photo : defaultUri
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
              claim={jobDetails?.owner?.claim}
              contact={jobDetails?.owner?.adjuster_data?.full_name}
              email={jobDetails?.owner?.adjuster_data?.email}
              icon={Icon2}
            />
          </View>
        </View>
        <VehicleConditions
          jobId={jobDetails?.job_id}
          taskId={jobDetails?.task_id}
          isParentLoading={isLoading}
          images={vehicleConditionsImages}
        />
      </ScrollView>
      {/* <LoadingSpinner isLoading={isLoading} /> */}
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
    marginBottom: 30,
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

Overview.propTypes = {
  route: PropTypes.object,
};
