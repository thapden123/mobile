import React from "react";
import { View, Text, Image } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../../theme";
import styles from "../ProfileScreen.styles";

export default function ProfileHeader({
  avatarUrl,
  displayName,
  email,
  joinDate,
  postCount,
  footprintCount,
  postLabel,
  footprintLabel,
}) {
  return (
    <View style={styles.avatarSection}>
      <Image
        source={{
          uri: avatarUrl,
        }}
        style={styles.avatar}
      />
      <Text style={styles.name}>{displayName}</Text>
      <Text style={styles.email}>{email}</Text>
      <Text style={styles.joinDate}>{joinDate}</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <MaterialCommunityIcons name="candle" size={20} color={colors.primary} style={styles.statsIcon} />
          <Text style={styles.statsLabel}>{postLabel}</Text>
          <Text style={styles.statsValue}>{postCount}</Text>
        </View>
        <View style={styles.statsRow}>
          <MaterialCommunityIcons name="shoe-print" size={20} color={colors.primary} style={styles.statsIcon} />
          <Text style={styles.statsLabel}>{footprintLabel}</Text>
          <Text style={styles.statsValue}>{footprintCount}</Text>
        </View>
      </View>
    </View>
  );
}
