import { StyleSheet } from "react-native";
import { colors, spacing } from "../../theme";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.grayLight },
  listContent: { padding: spacing.md },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  emptyText: { marginTop: spacing.md, color: colors.gray },
});