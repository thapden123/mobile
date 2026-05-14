import { View, Text, FlatList, Share, ActivityIndicator } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, spacing } from "../../theme";
import ScreenHeader from "../../components/screenheader/ScreenHeader";
import ActivityCard from "../../components/activitycard/ActivityCard";
import { usePaginatedList } from "../../hooks/usePaginatedList";
import { getMyPosts } from "../../api/posts";
import { LIMIT_LIST_ITEM } from "../../constants";
import styles from "./ListPostScreen.styles";

export default function ListPostScreen({ navigation }) {
  const { items, loading, hasMore, loadMore } = usePaginatedList(getMyPosts, LIMIT_LIST_ITEM);

  const handleShare = async (item) => {
    try {
      await Share.share({
        message: `Thắp sáng niềm tin: ${item.title}\nĐịa chỉ: ${item.location}\nMô tả: ${item.description}`,
      });
    } catch (error) {
      console.error(error.message);
    }
  };

const handleViewMap = (item) => {
  navigation.navigate("Map", {
    focusId: item.id,
    latitude: item.latitude,
    longitude: item.longitude,
  });
};

  return (
    <View style={styles.container}>
      <ScreenHeader title="Nến đã thắp" />
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <ActivityCard
            item={item}
            onShare={handleShare}
            onViewMap={handleViewMap}
            showStatus={true}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          loading ? <ActivityIndicator color={colors.primary} style={{ marginVertical: spacing.md }} /> : null
        }
        ListEmptyComponent={
          !loading && (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="candle" size={64} color={colors.grayBorder} />
              <Text style={styles.emptyText}>Danh sách trống</Text>
            </View>
          )
        }
      />
    </View>
  );
}