import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_SPACING,
  XSM_SPACING,
} from '../../utils/ui-constants';
import AppTitle from '../../components/AppTitle';
import ItemSeparator from '../../components/ItemSeparator';
import {FlatList} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Dropdown from '../../components/dropdown/Dropdown';

const CHECKLIST_DATA = [
  {
    id: 1,
    value: 'Inspect vehicle for external damage',
    selectedValue: '',
  },
  {
    id: 2,
    value: 'Check quality of materials used for repair',
    selectedValue: '',
  },
  {
    id: 3,
    value: 'Inspect paint job',
    selectedValue: '',
  },
  {
    id: 4,
    value: 'Review installation of replacement parts',
    selectedValue: '',
  },
  {
    id: 5,
    value: 'Check the alignment of body panels',
    selectedValue: '',
  },
  {
    id: 6,
    value: 'Inspect the welding jobs',
    selectedValue: '',
  },
];

const DROPDOWN_DATA = [
  {label: 'Yes', value: 'yes'},
  {label: 'No', value: 'no'},
  {label: "Doesn't apply", value: 'doesnotapply'},
];

const ChecklistItem = ({data, qcData, index, setQcData}) => {
  const handleOptionPress = controlValue => {
    let updatedData = [...qcData];
    updatedData[index].selectedValue = controlValue;
    setQcData(updatedData);
  };
  return (
    <View style={styles.qcItem}>
      <Text
        style={[styles.qcNumber, data?.selectedValue && styles.selectedItem]}>
        {index + 1}
      </Text>
      <Text style={[styles.qcText, data?.selectedValue && styles.selectedItem]}>
        {data?.value}
      </Text>
      <View style={styles.dropdownContainer}>
        <Dropdown
          data={DROPDOWN_DATA}
          placeholder="Select"
          controlled={true}
          handleOptionPress={handleOptionPress}
        />
      </View>
    </View>
  );
};

const QcChecklistScreen = () => {
  const [qcData, setQcData] = useState(CHECKLIST_DATA);
  return (
    <View style={styles.container}>
      <AppTitle title={'QC Chekclist'} />
      <ItemSeparator />

      <FlatList
        data={qcData}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => (
          <ChecklistItem
            data={item}
            index={index}
            qcData={qcData}
            setQcData={setQcData}
          />
        )}
        ItemSeparatorComponent={() => <ItemSeparator />}
      />
    </View>
  );
};

export default QcChecklistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: XSM_SPACING,
    paddingVertical: MID_SPACING,
  },

  qcItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: hp(1),
  },

  qcNumber: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  qcText: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    flex: 1,
  },

  selectedItem: {
    color: COLORS.GREY,
  },

  dropdownContainer: {
    flex: 0.5,
  },
});
