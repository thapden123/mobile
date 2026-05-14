import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },

  changeImageRow: {
  flexDirection: 'row',
  borderWidth: 1,
  borderColor: colors.grayBorder,
  borderRadius: radius.md,
  marginTop: spacing.sm,
  overflow: 'hidden',
},
changeImageBtn: {
  flex: 1,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: spacing.xs,
  paddingVertical: spacing.sm,
},
changeImageText: {
  fontSize: font.sm,
  color: colors.primary,
},
changeDivider: {
  width: 1,
  backgroundColor: colors.grayBorder,
},

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayBorder,
    gap: spacing.md,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: {
    fontSize: font.lg,
    fontWeight: font.bold,
    color: colors.text,
    textAlign: 'center',
    flex: 1,
  },

  body: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },

  label: {
    fontSize: font.md,
    fontWeight: font.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  imagePicker: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderColor: colors.grayBorder,
    borderRadius: radius.md,
    borderStyle: 'dashed',
    overflow: 'hidden',
    height: 140,
  },
  imagePickerBtn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  imagePickerText: {
    fontSize: font.md,
    color: colors.primary,
  },
  divider: {
    width: 1,
    backgroundColor: colors.grayBorder,
  },

  previewContainer: {
    position: 'relative',
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: radius.md,
    backgroundColor: colors.grayLight,
  },
  removeBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: 14,
  },

  hint: {
    marginTop: spacing.md,
    fontSize: font.sm,
    color: colors.gray,
    lineHeight: 20,
  },

  footer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.grayBorder,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: spacing.s14,
    alignItems: 'center',
    elevation: 3,
  },
  submitBtnDisabled: {
    backgroundColor: colors.gray,
    opacity: 0.6,
    elevation: 0,
  },
  submitBtnText: {
    color: colors.white,
    fontSize: font.lg,
    fontWeight: font.bold,
  },
  locationSection: {
    marginTop: spacing.lg,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.grayLight,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.grayBorder,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
  },
  locationTexts: {
    flex: 1,
  },
  coordsText: {
    fontSize: font.sm,
    fontWeight: 'bold',
    color: colors.text,
  },
  distanceText: {
    fontSize: font.xs,
    marginTop: 2,
  },
  noCoordsText: {
    fontSize: font.sm,
    color: colors.gray,
  },
  refreshLocBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingLeft: spacing.md,
    borderLeftWidth: 1,
    borderLeftColor: colors.grayBorder,
  },
  refreshLocText: {
    fontSize: font.sm,
    color: colors.primary,
    fontWeight: 'bold',
  },
});