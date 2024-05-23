import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import ConditionSection from '../../components/VehicleConditions/Sections/ConditionSection';
import DriveStatusSection from '../../components/VehicleConditions/Sections/DriveStatusSection';
import ExteriorSection from '../../components/VehicleConditions/Sections/ExteriorSection';
import FuelSection from '../../components/VehicleConditions/Sections/FuelSection';
import InteriorSection from '../../components/VehicleConditions/Sections/InteriorSection';
import LicensePlateSection from '../../components/VehicleConditions/Sections/LicensePlateSection';
import OdometerSection from '../../components/VehicleConditions/Sections/OdometerSection';
import SelectDamagedArea from '../../components/jobDetail/SelectDamagedArea';
import {COLORS, MID_SPACING} from '../../constants/ui';

const VehicleConditions = () => {
  const [driveStatus, setDriveStatus] = useState('');
  const [condition, setCondition] = useState(0);
  const [fuel, setFuel] = useState(0);
  const [licensePlateData, setLicensePlateData] = useState({
    imageUrl: '',
    licenseNumber: '',
    state: '',
    expiryDate: '',
  });
  const [exteriorData, setExteriorData] = useState({
    imageUrl: '',
    color: '',
    paintCode: '',
    trimCode: '',
  });
  const [interiorData, setInteriorData] = useState({
    imageUrl: '',
    color: '',
    productionDate: '',
  });
  const [odometerData, setOdometerData] = useState({
    imageUrl: '',
    mileageIn: '',
  });
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SelectDamagedArea />

        <DriveStatusSection
          driveStatus={driveStatus}
          setDriveStatus={setDriveStatus}
        />
        <ConditionSection condition={condition} setCondition={setCondition} />
        <LicensePlateSection
          licensePlateData={licensePlateData}
          setLicensePlateData={setLicensePlateData}
        />
        <ExteriorSection
          exteriorData={exteriorData}
          setExteriorData={setExteriorData}
        />
        <InteriorSection
          interiorData={interiorData}
          setInteriorData={setInteriorData}
        />
        <OdometerSection
          odometerData={odometerData}
          setOdometerData={setOdometerData}
        />
        <FuelSection fuel={fuel} setFuel={setFuel} />
      </ScrollView>
    </View>
  );
};

export default VehicleConditions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: MID_SPACING,
  },
});
