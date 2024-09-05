import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import IonIcons from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {ExportPhotos} from './ExportPhotos';

export function OptionContainer({
  isPending,
  isItemsSelected,
  isSelectMode,
  deleteHandler,
  modeSelectHandler,
}) {
  return (
    <View style={styles.iconContainer}>
      {isPending && <ActivityIndicator size="small" color={COLORS.WHITE} />}
      <ExportPhotos />
      {isItemsSelected && (
        <TouchableOpacity disabled={isPending} onPress={deleteHandler}>
          <IonIcons name="trash-outline" size={24} color={COLORS.WHITE} />
        </TouchableOpacity>
      )}
      <TouchableOpacity onPress={modeSelectHandler}>
        <MCIcon
          name="checkbox-multiple-blank-outline"
          size={24}
          color={isSelectMode ? COLORS.BLUE : COLORS.WHITE}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});

OptionContainer.propTypes = {
  isPending: PropTypes.bool,
  isItemsSelected: PropTypes.bool,
  isSelectMode: PropTypes.bool,
  deleteHandler: PropTypes.func,
  modeSelectHandler: PropTypes.func,
};
