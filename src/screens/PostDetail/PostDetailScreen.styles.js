import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, radius, font } from '../../theme';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  headerContainer: { width: width, height: 350, position: 'relative' },
  headerImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  noImageHeader: { width: '100%', height: '100%', backgroundColor: colors.primary + '10', justifyContent: 'center', alignItems: 'center' },
  
  backButton: {
    position: 'absolute',
    left: spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  contentCard: {
    flex: 1,
    marginTop: -30,
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: spacing.lg,
    paddingBottom: 120,
  },
  indicator: {
    width: 40,
    height: 4,
    backgroundColor: colors.grayBorder,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.xs,
  },

  mainInfo: {
    marginBottom: spacing.xs,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: spacing.md },
  dateTimeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  dateTimeText: { fontSize: font.sm, color: colors.primary, marginLeft: 8, fontWeight: '600' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  locationText: { fontSize: font.sm, color: colors.gray, marginLeft: 8, flex: 1 },
  phoneRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  phoneText: { fontSize: font.md, color: colors.primary, marginLeft: 8, fontWeight: 'bold' },

  divider: { height: 1, backgroundColor: colors.grayLight, marginVertical: spacing.md },

  section: { marginBottom: spacing.md },
  description: { fontSize: font.md, color: colors.textSecondary },

  gallerySection: { marginTop: spacing.md },
  galleryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: spacing.md },
  galleryTitle: { fontSize: font.md, fontWeight: 'bold', color: colors.text },
  galleryCount: { fontSize: font.xs, color: colors.primary },
  galleryList: { paddingRight: spacing.lg },
  galleryItem: { marginRight: spacing.md, borderRadius: radius.md, overflow: 'hidden' },
  galleryImage: { width: 120, height: 120, borderRadius: radius.md },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 54,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  secondaryBtnText: { marginLeft: spacing.sm, color: colors.primary, fontWeight: 'bold' },
  primaryBtn: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 54,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    elevation: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  primaryBtnText: { marginLeft: spacing.sm, color: colors.white, fontWeight: 'bold', fontSize: 16 },
});