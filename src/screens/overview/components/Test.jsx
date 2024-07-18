import {COLORS} from '@constants';
import {Dropdown} from 'common/components';
import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const CAR_AREAS = [
  {label: 'Select', value: ''},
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

const CarAreaSelector = () => {
  const [selections, setSelections] = useState([
    {id: 'primary', value: ''},
    {id: 'secondary', value: ''},
  ]);

  const getAvailableOptions = useCallback(
    currentId => {
      const selectedValues = selections
        .filter(item => item.id !== currentId && item.value !== '')
        .map(item => item.value);
      return CAR_AREAS.filter(option => !selectedValues.includes(option.value));
    },
    [selections],
  );

  const handleChange = useCallback((id, value) => {
    setSelections(prevSelections =>
      prevSelections.map(item =>
        item.id === id ? {...item, value: value === '' ? '' : value} : item,
      ),
    );
  }, []);

  const addNewDropdown = useCallback(() => {
    setSelections(prevSelections => [
      ...prevSelections,
      {id: `additional-${prevSelections.length}`, value: ''},
    ]);
  }, []);

  const removeDropdown = useCallback(id => {
    setSelections(prevSelections =>
      prevSelections.filter(item => item.id !== id),
    );
  }, []);

  console.log(selections);

  return (
    <View style={styles.container}>
      {selections.map((selection, index) => (
        <View key={selection.id} style={styles.dropdownContainer}>
          <Dropdown
            data={getAvailableOptions(selection.id)}
            value={selection.value}
            changeHandler={item => handleChange(selection.id, item.value)}
            placeholder={
              index === 0 ? 'Primary' : index === 1 ? 'Secondary' : 'Additional'
            }
          />
          {index > 1 && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeDropdown(selection.id)}>
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
      <TouchableOpacity style={styles.addButton} onPress={addNewDropdown}>
        <Text style={styles.addButtonText}>Add New</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: wp(4),
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  deleteButton: {
    marginLeft: wp(2),
    padding: wp(2),
    backgroundColor: COLORS.DANGER,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: COLORS.WHITE,
  },
  addButton: {
    backgroundColor: COLORS.PRIMARY,
    padding: wp(3),
    borderRadius: 5,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
});

export default CarAreaSelector;
