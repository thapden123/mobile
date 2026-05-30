import { View, Text, Image, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../theme";
import styles from "./ActivityCard.styles";
import { formatDate } from "../../utils/date";

export default function ActivityCard({ item, onShare, onViewMap, showStatus = false }) {
  const statusMap = {
    0: { label: 'CHỜ DUYỆT', color: '#FF9800', bg: '#FFF3E0' },
    2: { label: 'BỊ TỪ CHỐI', color: '#F44336', bg: '#FFEBEE' },
  };
  const statusInfo = statusMap[item.status];
  const hasStatus = showStatus && !!statusInfo;

  return (
    <View style={styles.itemCard}>
      {(item.myImageUrl || item.image || item.imageUrl) ? (
        <Image
          source={{ uri: item.myImageUrl || item.image || item.imageUrl }}
          style={styles.itemImage}
        />
      ) : (
        <View style={styles.noImage}>
          <MaterialCommunityIcons
            name={showStatus ? "candle" : "shoe-print"}
            size={32}
            color={colors.grayBorder}
          />
        </View>
      )}

      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle} numberOfLines={1}>
            {item.title || (showStatus ? "Chưa có tiêu đề" : "Điểm ghim ẩn danh")}
          </Text>
          <Text style={styles.dateText}>
            {formatDate(item.createdAt || item.timestamp)}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <MaterialCommunityIcons
            name="map-marker"
            size={12}
            color={colors.primary}
          />
          <Text style={styles.locationText} numberOfLines={1}>
            {item.location || "Chưa rõ địa chỉ"}
          </Text>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description || item.note || "Không có mô tả"}
        </Text>

        <View style={styles.actionRow}>
          {hasStatus && (
            <View style={[styles.statusTag, { backgroundColor: statusInfo.bg }]}>
              <Text style={[styles.statusText, { color: statusInfo.color }]}>{statusInfo.label}</Text>
            </View>
          )}
          <View style={styles.rightActions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => onShare(item)}
            >
              <MaterialCommunityIcons
                name="share-variant"
                size={16}
                color={colors.primary}
              />
              <Text style={styles.actionBtnText}>Chia sẻ</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.mapBtn]}
              onPress={() => onViewMap(item)}
            >
              <MaterialCommunityIcons
                name="map"
                size={16}
                color={colors.white}
              />
              <Text style={[styles.actionBtnText, styles.mapBtnText]}>
                Bản đồ
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
