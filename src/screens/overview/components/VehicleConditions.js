import {COLORS, MID_SPACING} from '@constants';
import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  ConditionSection,
  DriveStatusSection,
  ExteriorSectionOverview,
  FuelSection,
  InteriorSection,
  LicensePlateSection,
  OdometerSection,
  SelectDamagedArea,
} from './sections';

export function VehicleConditions() {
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
        <ExteriorSectionOverview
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
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: MID_SPACING,
  },
});
