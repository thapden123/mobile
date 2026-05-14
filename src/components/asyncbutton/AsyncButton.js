import React from 'react';
import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { colors } from '../../theme';
import styles from './AsyncButton.styles';

export default function AsyncButton({ onPress, disabled, loading, children, style, indicatorColor = colors.white }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[style, disabled && styles.disabled]}
    >
      {loading ? <ActivityIndicator size="small" color={indicatorColor} /> : children}
    </TouchableOpacity>
  );
}
