import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.white 
  },
  scrollContent: {
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: font.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subLabel: {
    fontSize: font.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  imageActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  imageActionBtn: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.grayBorder,
    borderRadius: radius.md,
    borderStyle: 'dashed',
    gap: spacing.xs,
  },
  imageActionText: {
    color: colors.primary,
    fontWeight: '500',
    fontSize: font.sm,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    borderRadius: radius.md,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  changeImageActions: {
    position: 'absolute',
    bottom: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  changeImageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.sm,
    gap: 4,
  },
  changeImageText: {
    color: colors.white,
    fontSize: font.sm,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: colors.grayLight,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  locIcon: {
    marginRight: spacing.sm,
  },
  locationText: {
    flex: 1,
    fontSize: font.md,
    color: colors.text,
  },
  locationBtn: {
    backgroundColor: colors.primary,
    padding: spacing.sm,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  locationBtnText: {
    color: colors.white,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.grayBorder,
    borderRadius: radius.md,
    padding: spacing.sm,
    height: 100,
    textAlignVertical: 'top',
    fontSize: font.md,
    color: colors.text,
    backgroundColor: colors.white,
  },
  inputSingle: {
    borderWidth: 1,
    borderColor: colors.grayBorder,
    borderRadius: radius.md,
    padding: spacing.sm,
    fontSize: font.md,
    color: colors.text,
    backgroundColor: colors.white,
  },
  switchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  switchLabelContainer: {
    flex: 1,
    paddingRight: spacing.md,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  submitBtnText: {
    color: colors.white,
    fontSize: font.lg,
    fontWeight: 'bold',
  },
  bottomActions: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
});
