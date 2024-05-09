import PropTypes from 'prop-types';
import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {COLORS} from '../../utils/ui-constants';

export default function LoadingSpinner({isLoading}) {
  if (!isLoading) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.spinnerContainer}>
        <ActivityIndicator size="large" color={COLORS.LOADING_SPINNER} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.LOADING_SPINNER_OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  spinnerContainer: {
    alignItems: 'center',
  },
});

LoadingSpinner.propTypes = {
  isLoading: PropTypes.bool,
};
