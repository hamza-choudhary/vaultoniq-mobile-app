import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';

export function LoadingSpinner({isLoading, style, hasBackground = false}) {
  if (!isLoading) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        hasBackground && styles.spinnerBackground,
        style,
      ]}>
      <ActivityIndicator size="large" color={COLORS.WHITE} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  spinnerBackground: {
    backgroundColor: COLORS.BG_BASE,
  },
});

LoadingSpinner.propTypes = {
  isLoading: PropTypes.bool,
  hasBackground: PropTypes.bool,
  style: PropTypes.object,
};
