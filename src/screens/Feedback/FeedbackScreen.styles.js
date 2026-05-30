import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  content: { flex: 1, padding: spacing.lg },
  label: { fontSize: font.md, color: colors.text, marginBottom: spacing.sm },
  input: {
    minHeight: 160,
    borderWidth: 1,
    borderColor: colors.grayBorder,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: font.md,
    color: colors.text,
    backgroundColor: colors.grayLight,
  },
  counterText: { marginTop: spacing.xs, color: colors.gray, fontSize: font.sm, textAlign: 'right' },
  rulesBox: {
    marginTop: spacing.md,
  },
  rulesItem: {
    fontSize: font.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
    backgroundColor: colors.white,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  submitText: { color: colors.white, fontWeight: 'bold', fontSize: font.md },
});
