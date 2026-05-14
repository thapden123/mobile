import { StyleSheet } from "react-native";
import { colors, spacing, radius, font } from "../../theme";

export default StyleSheet.create({
  itemCard: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemImage: { 
    width: 90, 
    height: 90, 
    borderRadius: radius.sm 
  },
  noImage: {
    width: 90,
    height: 90,
    borderRadius: radius.sm,
    backgroundColor: colors.grayLight,
    justifyContent: "center",
    alignItems: "center",
  },
  itemContent: { 
    flex: 1, 
    marginLeft: spacing.md,
    justifyContent: "space-between",
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: font.md,
    fontWeight: font.bold,
    color: colors.text,
    flex: 1,
  },
  statusTag: { 
    paddingHorizontal: 6, 
    paddingVertical: 2, 
    borderRadius: radius.xs,
    marginLeft: spacing.xs,
  },
  statusText: { 
    fontSize: 9, 
    fontWeight: font.bold 
  },
  metaRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 4 
  },
  locationText: {
    fontSize: 11,
    color: colors.gray,
    marginLeft: 4,
    flex: 1,
  },
  dateText: { 
    fontSize: 10, 
    color: colors.gray,
    marginLeft: spacing.sm,
  },
  description: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 16,
  },
  actionRow: { 
    flexDirection: "row", 
    justifyContent: "flex-end",
    alignItems: "center",
  },
  rightActions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  actionBtnText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: font.bold,
    marginLeft: 4,
  },
  mapBtn: { backgroundColor: colors.primary },
  mapBtnText: { color: colors.white },
});
