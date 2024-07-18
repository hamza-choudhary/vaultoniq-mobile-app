import {CAR_AREAS_DROPDOWN, COLORS, FONT_SIZE, FONTS} from '@constants';
import {Dropdown} from 'common/components';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';
import {CarChart} from './CarChart';
import {Card} from './Card';

export function DamagedAreas() {
  const [selections, setSelections] = useState([
    {id: 'primary', value: ''},
    {id: 'secondary', value: ''},
  ]);

  function getAvailableOptions(id) {
    //? values which are already in selections
    const selectedValues = selections
      .filter(item => item.id !== id && item.value !== '')
      .map(item => item.value);

    //? return only values from car_areas which are not yet selected
    return CAR_AREAS_DROPDOWN.filter(
      item => !selectedValues.includes(item.value),
    );
  }

  function addNewDropdown() {
    if (selections.length === CAR_AREAS_DROPDOWN.length - 1) {
      return;
    }
    setSelections(prev => [
      ...prev,
      {id: `addional-${prev.length}`, value: ''},
    ]);
  }

  function handleChange(id, value) {
    setSelections(prev =>
      prev.map(item => (item.id === id ? {...item, value: value} : item)),
    );
  }

  function deleteDropdown(id) {
    setSelections(prev => {
      if (id === 'primary' || id === 'secondary') {
        return prev.map(item => (item.id === id ? {...item, value: ''} : item));
      }
      return prev.filter(item => item.id !== id);
    });
  }

  function getActiveIndexes() {
    return selections
      .filter(item => item.value !== '')
      .map(item => +item.value);
  }

  function getLabel(id) {
    if (id === 'primary' || id === 'secondary') {
      return id;
    }
    return 'Additional';
  }

  return (
    <Card>
      <View style={styles.container}>
        <Text style={styles.heading}>Select Damaged Areas</Text>
        <CarChart activeIndexes={getActiveIndexes()} />
        <View style={styles.dropdownContainer}>
          {selections.map(item => (
            <View style={styles.item} key={item.id}>
              <Text style={styles.label}>{getLabel(item.id)}</Text>
              <Dropdown
                data={getAvailableOptions(item.id)}
                value={item.value}
                changeHandler={dropdownValue =>
                  handleChange(item.id, dropdownValue.value)
                }
              />
              <TouchableOpacity
                style={styles.btn}
                onPress={() => deleteDropdown(item.id)}>
                <Icon name="trash" size={25} color={COLORS.WHITE} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
        {selections.length <= CAR_AREAS_DROPDOWN.length - 2 && (
          <TouchableOpacity style={styles.addBtn} onPress={addNewDropdown}>
            <Octicons name="plus" size={20} color={COLORS.BLUE} />
            <Text style={styles.addNew}>Add new</Text>
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {gap: 10},
  content: {flex: 1, gap: 10},
  heading: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  dropdownContainer: {gap: 15, marginTop: 30},
  item: {flexDirection: 'row', alignItems: 'center', gap: 12},
  btn: {
    width: wp(12),
    height: wp(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.GREY,
    textTransform: 'capitalize',
    width: wp(20),
  },
  addBtn: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    alignSelf: 'flex-end',
    padding: 10,
  },
  addNew: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.BLUE,
    fontSize: FONT_SIZE.MEDIUM,
    textTransform: 'capitalize',
  },
});

DamagedAreas.propTypes = {
  condition: PropTypes.number,
};
