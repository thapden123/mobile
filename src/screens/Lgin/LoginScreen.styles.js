import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },

  title: {
    fontSize: font.xxl,
    fontWeight: font.bold,
    color: colors.primary,
    marginBottom: spacing.sm,
    padding: 20
  },
  subtitle: {
    fontSize: font.lg,
    color: colors.gray,
    marginBottom: spacing.xxl,
    textAlign: 'center',
  },
  googleButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    padding: spacing.s14,
    alignItems: 'center',
    width: '100%',
  },
  googleButtonText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },
});
