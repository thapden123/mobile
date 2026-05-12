import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { colors } from '../theme';

export default function AsyncButton({ onPress, disabled, loading, children, style, indicatorColor = colors.white }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[style, disabled && { opacity: 0.5 }]}
    >
      {loading ? <ActivityIndicator size="small" color={indicatorColor} /> : children}
    </TouchableOpacity>
  );
}