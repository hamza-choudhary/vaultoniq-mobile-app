import {PrimaryButton} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {SafeAreaView, StyleSheet, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import UserInfoCard from './components/UserInfoCard';
import VehicleOverview from './components/VehicleOverview';

export default function Overview() {
  const DUMMY_DATA = {
    id: 'ro 18398',
    name: '2016 Jeep Grand Cherokee Limited RWD 4d utv',
    imgURI:
      'https://images.unsplash.com/photo-1441148345475-03a2e82f9719?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    vin: 'ic4re2343284',
  };

  const Icon1 = <Fontisto name="person" color={COLORS.WHITE} size={30} />;
  const Icon2 = <Octicons name="shield-check" color={COLORS.WHITE} size={30} />;
  const Icon3 = (
    <Entypo name="circle-with-plus" color={COLORS.WHITE} size={30} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentWrapper}>
        <VehicleOverview
          id={DUMMY_DATA.id}
          name={DUMMY_DATA.name}
          imgURI={DUMMY_DATA.imgURI}
          vin={DUMMY_DATA.vin}
        />
        <View style={styles.userInfoCard}>
          <UserInfoCard
            title="Garrett Abney"
            subTitle="Owner - Insured"
            contact="(255) 588-8347"
            email="garret_la@email.com"
            borderBottom={true}
            icon={Icon1}
          />
          <UserInfoCard
            title="State from insurance"
            subTitle="33-693-343"
            contact="cilian murphy"
            email="cilian@email.com"
            icon={Icon2}
          />
        </View>
      </View>
      <View style={styles.photoBtn}>
        <PrimaryButton title="Photos" icon={Icon3} />
      </View>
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
    paddingHorizontal: 10,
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
    paddingHorizontal: wp(20),
  },
});
