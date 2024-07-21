import {INTAKE} from '@actionTypes';
import {Dropdown} from '@common/components';
import {CAR_AREAS_DROPDOWN, COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';
import {CarChart} from './CarChart';
import {Card} from './Card';

export function DamagedAreas({intake, dispatch}) {
  function getAvailableOptions(id) {
    //? values which are already in selections
    const selectedValues = intake.damaged_areas
      .filter(item => item.id !== id && item.area_no !== '')
      .map(item => item.area_no);

    //? return only values from car_areas which are not yet selected
    return CAR_AREAS_DROPDOWN.filter(
      item => !selectedValues.includes(item.value),
    );
  }

  function addNewDropdown() {
    const nextId = Math.max(...intake.damaged_areas.map(item => item.id)) + 1;

    dispatch({
      type: INTAKE.ADD_DAMAGED_AREA,
      payload: {id: nextId, area_no: '', name: ''},
    });
  }

  function handleChange(id, value) {
    dispatch({
      type: INTAKE.UPDATE_DAMAGED_AREA,
      payload: {id, area_no: value, name: value},
    });
  }

  function deleteDropdown(id) {
    if (id === 1 || id === 2) {
      dispatch({
        type: INTAKE.UPDATE_DAMAGED_AREA,
        payload: {id, area_no: '', name: ''},
      });
    } else {
      dispatch({
        type: INTAKE.DELETE_DAMAGED_AREA,
        payload: id,
      });
    }
  }

  function getActiveIndexes() {
    return intake.damaged_areas
      .filter(item => item.area_no !== '')
      .map(item => +item.area_no);
  }

  function getLabel(id) {
    if (id === 1) {
      return 'primary';
    } else if (id === 2) {
      return 'secondary';
    }
    return 'Additional';
  }

  return (
    <Card>
      <View style={styles.container}>
        <Text style={styles.heading}>Select Damaged Areas</Text>
        <CarChart activeIndexes={getActiveIndexes()} />
        <View style={styles.dropdownContainer}>
          {intake?.damaged_areas?.map(item => (
            <View style={styles.item} key={item.id}>
              <Text style={styles.label}>{getLabel(item.id)}</Text>
              <Dropdown
                data={getAvailableOptions(item.id)}
                value={item.area_no}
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
        {intake.damaged_areas.length < CAR_AREAS_DROPDOWN.length - 1 && (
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
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
