import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  content: { paddingBottom: spacing.xl * 2 },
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
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.grayBorder,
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
    borderWidth: 1,
    borderColor: colors.grayBorder,
  },
  feedbackCard: {
    borderWidth: 1,
    borderColor: colors.grayBorder,
  },
  headerFeedbackBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  cardLabel: { fontSize: font.md, color: colors.text, fontWeight: '600' },
  viewAllText: { fontSize: 12, color: colors.primary, fontWeight: font.bold },
  viewAllBtn: { flexDirection: 'row', alignItems: 'center' },

  emptyText: { fontSize: font.md, color: colors.gray, fontStyle: 'italic', marginTop: spacing.sm },
  postItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayLight,
  },
  postIconWrapper: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary + '15', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md, overflow: 'hidden' },
  postThumbnail: { width: '100%', height: '100%', resizeMode: 'cover' },
  postInfo: { flex: 1 },
  postTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  postTitle: { fontSize: font.md, fontWeight: font.bold, color: colors.text, flex: 1 },
  postTime: { fontSize: 10, color: colors.gray, marginLeft: spacing.sm },
  postDesc: { fontSize: font.sm, color: colors.textSecondary },

  statusTag: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.xs,
    marginLeft: spacing.sm,
  },
  statusText: {
    fontSize: 10,
    fontWeight: font.bold,
  },
  statusPending: {
    backgroundColor: '#FFF3E0',
  },
  statusPendingText: {
    color: '#FF9800',
  },
  statusRejected: {
    backgroundColor: '#FFEBEE',
  },
  statusRejectedText: {
    color: '#F44336',
  },

  adminBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.xs,
    elevation: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  adminBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  adminBtnText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: font.md,
  },
  bottomActions: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
    gap: spacing.sm,
  },
  actionBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    padding: spacing.md,
    alignItems: 'center',
  },
  adminPinBtn: {
    backgroundColor: colors.secondary,
  },
  actionBtnText: { color: colors.white, fontSize: font.lg, fontWeight: font.bold },
  sidebarOverlay: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  sidebarBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  sidebarBackdropTouchable: {
    flex: 1,
  },
  sidebar: {
    width: '70%',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  sidebarTitle: {
    fontSize: font.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  sidebarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  sidebarDivider: {
    height: 1,
    backgroundColor: colors.grayLight,
  },
  sidebarBtnText: {
    fontSize: font.md,
    color: colors.text,
    fontWeight: '500',
  },
});
