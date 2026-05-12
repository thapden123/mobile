import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white },
  text: { fontSize: font.h1, marginBottom: spacing.lg, color: colors.text },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    padding: spacing.s14,
    alignItems: 'center',
    width: '80%'
  },
  buttonText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },
});
