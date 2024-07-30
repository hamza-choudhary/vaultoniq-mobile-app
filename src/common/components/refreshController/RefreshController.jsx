import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import {RefreshControl} from 'react-native';

export function RefreshController({refreshing = false, onRefresh, ...props}) {
  return (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor={COLORS.WHITE}
      {...props}
    />
  );
}

RefreshController.propTypes = {
  refreshing: PropTypes.bool,
  onRefresh: PropTypes.func,
};
