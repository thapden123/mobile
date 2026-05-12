import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.grayLight },
  content: { paddingBottom: spacing.xl },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  avatarSection: {
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: spacing.xl,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: spacing.md,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  name: { fontSize: font.xl, fontWeight: font.bold, color: colors.text, marginBottom: spacing.xs },
  email: { fontSize: font.md, color: colors.gray },
  joinDate: { fontSize: font.sm, color: colors.primary, marginTop: spacing.xs, fontStyle: 'italic' },

  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.grayLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  statsIcon: { marginRight: spacing.sm },
  statsLabel: { fontSize: font.md, color: colors.textSecondary, marginRight: spacing.sm },
  statsValue: { fontSize: font.lg, fontWeight: font.bold, color: colors.primary },

  card: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  cardLabel: { fontSize: font.sm, color: colors.gray, marginBottom: spacing.sm },
  phoneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phoneText: { fontSize: font.lg, color: colors.text },
  editText: { fontSize: font.md, color: colors.primary },

  editRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: font.lg,
    color: colors.text,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minWidth: 60,
    alignItems: 'center',
  },
  saveBtnDisabled: {
    backgroundColor: colors.grayBorder,
  },
  saveBtnText: { color: colors.white, fontWeight: font.bold },
  saveBtnTextDisabled: { color: colors.gray },

  emptyText: { fontSize: font.md, color: colors.gray, fontStyle: 'italic', marginTop: spacing.sm },
  postItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayLight,
  },
  postIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.grayLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  postInfo: { flex: 1 },
  postTitle: { fontSize: font.md, fontWeight: font.bold, color: colors.text, marginBottom: 2 },
  postDesc: { fontSize: font.sm, color: colors.textSecondary },

  logoutBtn: {
    margin: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    padding: spacing.md,
    alignItems: 'center',
  },
  logoutText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },
});
