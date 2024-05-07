import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import DatePicker from 'react-native-date-picker';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS, FONT_SIZE, MID_BORDER_RADIUS} from '../../utils/ui-constants';
const DateItem = ({
  periodName,
  date,
  setDate,
  formattedDate,
  setFormattedDate,
}) => {
  const [open, setOpen] = useState(false);
  const [dateType, setDateType] = useState('start');

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.dateItemContainer}>
        <Text style={styles.dateItemText1}>{periodName} period</Text>

        <TouchableOpacity
          style={styles.dateContainer}
          onPress={() => {
            setDateType('start');
            setOpen(true);
          }}>
          <Text style={styles.dateText}>
            {formattedDate?.start ? formattedDate?.start : 'N/A'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.dateItemText2}>to</Text>

        <TouchableOpacity
          style={styles.dateContainer}
          onPress={() => {
            setDateType('end');
            setOpen(true);
          }}>
          <Text style={styles.dateText}>
            {formattedDate?.end ? formattedDate?.end : 'N/A'}
          </Text>
        </TouchableOpacity>
      </View>

      <DatePicker
        modal
        mode="date"
        open={open}
        date={date[dateType]}
        onConfirm={date => {
          setOpen(false);
          const formattedDate = date.toLocaleDateString('en-US', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          });
          //   console.log(formattedDate);
          setDate(prevState => ({
            ...prevState,
            [dateType]: date,
          }));
          setFormattedDate(prevState => ({
            ...prevState,
            [dateType]: formattedDate,
          }));
        }}
        onCancel={() => {
          setOpen(false);
        }}
      />
    </GestureHandlerRootView>
  );
};

export default DateItem;

const styles = StyleSheet.create({
  container: {},
  dateItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: wp(5),
    width: '100%',
  },
  dateItemText1: {
    color: COLORS.LIGHT_GREY,
    flex: 1,
  },
  dateItemText2: {
    color: COLORS.LIGHT_GREY,
    // flex: 1,
  },
  dateContainer: {
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GREY,
    padding: hp(0.5),
    borderRadius: MID_BORDER_RADIUS,
    // flex: 1,
    width: wp(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.BASE,
  },
});
