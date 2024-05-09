import PropTypes from 'prop-types';
import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {COLORS} from '../../utils/ui-constants';

export default function LoadingSpinner({isLoading, style}) {
  if (!isLoading) {
    return null;
  }

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size="large" color={COLORS.LOADING_SPINNER} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
});

LoadingSpinner.propTypes = {
  isLoading: PropTypes.bool,
  style: PropTypes.object,
};
