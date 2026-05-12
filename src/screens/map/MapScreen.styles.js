import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1 },

  topBar: {
    position: 'absolute',
    top: spacing.xxl,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    height: 44,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: font.md,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  gpsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  avatarBtn: {
    width: 42,
    height: 42,
    borderRadius: 22,
    elevation: 4,
    borderWidth: 2,
    borderColor: colors.primary,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  loginBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    elevation: 4,
  },
  loginBtnText: {
    color: colors.white,
    fontSize: font.md,
    fontWeight: font.bold,
  },

  postButton: {
    position: 'absolute',
    bottom: spacing.xl,
    alignSelf: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: spacing.s14,
    paddingHorizontal: spacing.xl,
    elevation: 5,
  },
  postButtonText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },

  overlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modal: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
  },
  modalTitle: { fontSize: font.xl, fontWeight: font.bold, marginBottom: spacing.sm, color: colors.primary },
  modalSubtitle: { fontSize: font.md, color: colors.gray, marginBottom: spacing.lg },
  modalButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  modalButtonText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },
  modalSkip: { textAlign: 'center', color: colors.gray, fontSize: font.md },
});
