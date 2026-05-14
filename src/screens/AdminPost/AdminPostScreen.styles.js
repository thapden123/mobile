import { StyleSheet } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grayLight,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 180,
    backgroundColor: colors.grayBorder,
  },
  cardBody: {
    padding: spacing.md,
  },
  cardTitle: {
    fontSize: font.lg,
    fontWeight: font.bold,
    color: colors.text,
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: font.sm,
    color: colors.gray,
    marginBottom: spacing.sm,
  },
  cardNote: {
    fontSize: font.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  cardFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.grayBorder,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  rejectBtn: {
    flex: 1,
    height: 44,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.error || '#F44336',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rejectBtnText: {
    color: colors.error || '#F44336',
    fontWeight: 'bold',
  },
  approveBtn: {
    flex: 2,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  approveBtnText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    marginTop: spacing.md,
    fontSize: font.md,
    color: colors.gray,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
