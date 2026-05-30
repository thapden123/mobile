import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../../theme";
import styles from "../ProfileScreen.styles";

export default function ProfilePostItem({
  icon,
  title,
  description,
  status,
  rightText,
  onPress,
  titleFallback,
  descriptionFallback,
  pendingLabel,
}) {
  const content = (
    <View style={styles.postItem}>
      <View style={styles.postIconWrapper}>
        <MaterialCommunityIcons name={icon} size={24} color={colors.primary} />
      </View>
      <View style={styles.postInfo}>
        <View style={styles.postTitleRow}>
          <Text style={styles.postTitle} numberOfLines={1}>
            {title || titleFallback}
          </Text>
          {rightText ? <Text style={styles.postTime}>{rightText}</Text> : null}
          {status === 0 && (
            <View style={[styles.statusTag, styles.statusPending]}>
              <Text style={[styles.statusText, styles.statusPendingText]}>{pendingLabel}</Text>
            </View>
          )}
        </View>
        <Text style={styles.postDesc} numberOfLines={1}>
          {description || descriptionFallback}
        </Text>
      </View>
    </View>
  );

  if (!onPress) return content;

  return (
    <TouchableOpacity onPress={onPress}>
      {content}
    </TouchableOpacity>
  );
}
