// import {Dropdown} from '@common/components';
// import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
// import {DROPDOWN_DUMMY_DATA} from '@constants/dummy-data';
// import {StyleSheet, Text, View} from 'react-native';
// import {
//   heightPercentageToDP as hp,
//   widthPercentageToDP as wp,
// } from 'react-native-responsive-screen';
// import {CarChart} from '../CarChart';
// import {useEffect, useState} from 'react';

// export function SelectDamagedArea({data}) {
//   console.log('damaged areas data: ', data);
//   const [activeIndexes, setActiveIndexes] = useState([]);

//   // useEffect(() => {
//   //   const extractedIndexes = data?.map(item => parseInt(item.area_no));
//   //   console.log('extractedIndexes: ', extractedIndexes);
//   //   setActiveIndexes(extractedIndexes);
//   // }, []);

//   return (
//     <View style={styles.card}>
//       <Text style={styles.h1}>Select damaged areas</Text>
//       <View style={styles.chartContainer}>
//         <CarChart activeIndexes={[1, 3, 5]} />
//       </View>
//       <View style={styles.dropdownContainer}>
//         <Text style={styles.label}>Primary</Text>
//         <View style={styles.dropdown}>
//           <Dropdown
//             data={DROPDOWN_DUMMY_DATA}
//             placeholder="Select Primary"
//             changeHandler={() => {}}
//           />
//         </View>
//       </View>
//       <View style={styles.dropdownContainer}>
//         <Text style={styles.label}>Secondary</Text>
//         <View style={styles.dropdown}>
//           <Dropdown
//             data={DROPDOWN_DUMMY_DATA}
//             placeholder="Select Secondary"
//             changeHandler={() => {}}
//           />
//         </View>
//       </View>
//       <View style={styles.dropdownContainer}>
//         <Text style={styles.label}>Additional</Text>
//         <View style={styles.dropdown}>
//           <Dropdown
//             data={DROPDOWN_DUMMY_DATA}
//             placeholder="Select Area"
//             changeHandler={() => {}}
//           />
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     display: 'flex',
//     flexDirection: 'column',
//     width: '100%',
//     backgroundColor: COLORS.BG_DARK,
//     borderRadius: DEFAULT_BORDER_RADIUS,
//     borderColor: COLORS.DEFAULT_BORDER,
//     borderWidth: 1,
//     paddingVertical: hp('2.25%'),
//     marginBottom: hp('2.25%'),
//   },
//   h1: {
//     color: COLORS.WHITE,
//     fontFamily: FONTS.BOLD,
//     fontSize: FONT_SIZE.LARGE,
//     textAlign: 'center',
//   },
//   chartContainer: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginVertical: 25,
//   },
//   dropdownContainer: {
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 0,
//     paddingHorizontal: 15,
//     marginVertical: 5,
//   },
//   dropdown: {
//     flex: 1,
//   },
//   label: {
//     width: wp(25),
//     color: COLORS.GREY,
//     fontFamily: FONTS.BASE,
//     fontSize: FONT_SIZE.BASE,
//   },
// });

import {useEffect, useState} from 'react';
import {Alert, StyleSheet, Text, View} from 'react-native';
import {Dropdown} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {CarChart} from '../CarChart';

const CAR_AREAS = [
  {label: 'Front', value: '12'},
  {label: 'Right Front', value: '1'},
  {label: 'Right Fender', value: '2'},
  {label: 'Right', value: '3'},
  {label: 'Right Rear', value: '4'},
  {label: 'Right QP', value: '5'},
  {label: 'Rear', value: '6'},
  {label: 'Left QP', value: '7'},
  {label: 'Left Rear', value: '8'},
  {label: 'Left', value: '9'},
  {label: 'Left Fender', value: '10'},
  {label: 'Left Front', value: '11'},
];

export function SelectDamagedArea({data, setDamagedAreas}) {
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [activeIndexes, setActiveIndexes] = useState([]);
  // const [resetDropdownValue, setResetDropdownValue] = useState(false);
  const [resetDropdownIndex, setResetDropdownIndex] = useState(null);

  useEffect(() => {
    const extractedIndexes = data?.map(item => parseInt(item.area_no));
    setActiveIndexes(extractedIndexes);
    setSelectedAreas(data || []);
  }, [data]);

  useEffect(() => {
    const extractedIndexes = selectedAreas?.map(item => parseInt(item.area_no));
    setActiveIndexes(extractedIndexes);
    setDamagedAreas(selectedAreas);
  }, [selectedAreas]);

  const handleAddNewArea = () => {
    const hasUnselectedArea = selectedAreas.some(area => !area.name);
    if (!hasUnselectedArea) {
      setSelectedAreas([...selectedAreas, {area_no: '', name: ''}]);
    }
  };

  const handleAreaChange = (index, value) => {
    const isDuplicate = selectedAreas.some(
      area => area.area_no === value.value || area.name === value.label,
    );
    const updatedAreas = [...selectedAreas];

    if (isDuplicate) {
      // setResetDropdownValue(true);
      setResetDropdownIndex(index);
      return Alert.alert(`${value.label} has already been selected`);
    } else {
      updatedAreas[index] = {
        ...updatedAreas[index],
        area_no: value.value,
        name: value.label,
      };
    }
    setSelectedAreas(updatedAreas);
  };

  console.log('selectedAreas: ', selectedAreas);

  const dropdownData = CAR_AREAS.map(area => ({
    label: area.label,
    value: area.value,
    disabled: selectedAreas.some(selected => selected.area_no === area.value),
  }));

  return (
    <View style={styles.card}>
      <Text style={styles.h1}>Select damaged areas</Text>
      <View style={styles.chartContainer}>
        <CarChart activeIndexes={activeIndexes} />
      </View>
      {selectedAreas.map((area, index) => (
        <View style={styles.dropdownContainer} key={index}>
          <Text style={styles.label}>
            {index === 0 ? 'Primary' : index === 1 ? 'Secondary' : 'Additional'}
          </Text>
          <View style={styles.dropdown}>
            <Dropdown
              data={dropdownData}
              value={area.area_no}
              placeholder={`Select ${
                index === 0 ? 'Primary' : index === 1 ? 'Secondary' : 'Area'
              }`}
              resetDropdownValue={resetDropdownIndex === index}
              setResetDropdownValue={setResetDropdownIndex}
              changeHandler={value => handleAreaChange(index, value)}
            />
          </View>
        </View>
      ))}
      <View style={styles.addButtonContainer}>
        <Text style={styles.addButton} onPress={handleAddNewArea}>
          Add New
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    backgroundColor: COLORS.BG_DARK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
    paddingVertical: hp('2.25%'),
    marginBottom: hp('2.25%'),
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    textAlign: 'center',
  },
  chartContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 25,
  },
  dropdownContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginVertical: 5,
  },
  dropdown: {
    flex: 1,
  },
  label: {
    width: wp(25),
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  addButtonContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  addButton: {
    color: COLORS.BLUE,
    fontSize: FONT_SIZE.BASE,
    fontWeight: 'bold',
  },
});
