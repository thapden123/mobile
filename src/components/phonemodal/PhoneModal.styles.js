import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  overlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modal: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
  },
  title: { fontSize: font.xl, fontWeight: font.bold, marginBottom: spacing.sm, color: colors.primary },
  subtitle: { fontSize: font.md, color: colors.gray, marginBottom: spacing.lg },
  input: {
    borderWidth: 1,
    borderColor: colors.grayBorder,
    borderRadius: radius.sm,
    padding: spacing.s12,
    marginBottom: spacing.md,
    fontSize: font.lg,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    padding: spacing.s14,
    alignItems: 'center',
    marginBottom: spacing.s12,
  },
  buttonText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },
  skip: { textAlign: 'center', color: colors.gray, fontSize: font.md },
});
