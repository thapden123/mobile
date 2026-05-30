import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, spacing } from "../../theme";
import { useAlert } from "../../hooks/useAlert";
import { useProfile } from "./useProfile";
import ScreenHeader from "../../components/screenheader/ScreenHeader";
import ProfileHeader from "./components/ProfileHeader";
import ProfilePostItem from "./components/ProfilePostItem";
import ProfileSidebar from "./components/ProfileSidebar";
import styles from "./ProfileScreen.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { formatDate, formatDateOnly } from "../../utils/date";

export default function ProfileScreen({ user, navigation, isAdmin }) {
  const insets = useSafeAreaInsets();
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const {
    profile,
    postCount,
    footprintCount,
    footprints,
    posts,
    postsLoading,
    footprintsLoading,
    logout,
    postsError,
    footprintsError,
    clearPostsError,
    clearFootprintsError,
  } = useProfile(user);
  const { showAlert } = useAlert();

  React.useEffect(() => {
    if (postsError) {
      showAlert(postsError);
      clearPostsError();
    }
  }, [postsError, showAlert, clearPostsError]);

  React.useEffect(() => {
    if (footprintsError) {
      showAlert(footprintsError);
      clearFootprintsError();
    }
  }, [footprintsError, showAlert, clearFootprintsError]);

  const handleLogout = () => {
    showAlert("Bạn chắc chắn muốn đăng xuất?", {
      showCancel: true,
      confirmText: "Đăng xuất",
      cancelText: "Huỷ",
      onConfirm: async () => {
        try {
          await logout();
          navigation.reset({ index: 0, routes: [{ name: "Map" }] });
        } catch (err) {
          showAlert(err?.message || "Đăng xuất thất bại");
        }
      },
    });
  };

  const joinDate = formatDateOnly(user?.metadata?.creationTime) || "Chưa rõ";
  const displayName = user?.displayName || profile?.name || "Người dùng";
  const email = user?.email || profile?.email || "";
  const avatarUrl =
    user?.photoURL ||
    profile?.avatarUrl ||
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  if (!profile) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={{ flex: 1 }}>
        <ScreenHeader
          title="Hồ sơ"
          rightComponent={(
            <TouchableOpacity
              style={styles.headerFeedbackBtn}
              onPress={() => (isAdmin ? setSidebarVisible(true) : navigation.navigate("Feedback"))}
            >
              <MaterialCommunityIcons
                name={isAdmin ? "menu" : "comment-text-outline"}
                size={22}
                color={colors.primary}
              />
            </TouchableOpacity>
          )}
        />

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProfileHeader
            avatarUrl={avatarUrl}
            displayName={displayName}
            email={email}
            joinDate={`Tham gia từ: ${joinDate}`}
            postCount={postCount}
            footprintCount={footprintCount}
            postLabel="Thắp đèn:"
            footprintLabel="Dấu chân:"
          />

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>Danh sách nến đã thắp</Text>
              {posts.length > 0 && (
                <TouchableOpacity
                  style={styles.viewAllBtn}
                  onPress={() => navigation.navigate("ListPost", { items: posts })}
                >
                  <Text style={styles.viewAllText}>Xem tất cả</Text>
                  <MaterialCommunityIcons name="chevron-right" size={16} color={colors.primary} />
                </TouchableOpacity>
              )}
            </View>
            {postsLoading ? (
              <ActivityIndicator color={colors.primary} />
            ) : posts.length === 0 ? (
              <Text style={styles.emptyText}>Bạn chưa thắp ngọn nến nào.</Text>
            ) : (
              posts.map((post) => (
                <ProfilePostItem
                  key={post.id}
                  icon="candle"
                  title={post.title}
                  description={post.description}
                  status={post.status}
                  titleFallback="Chưa có tiêu đề"
                  descriptionFallback="Chưa có mô tả"
                  pendingLabel="CHỜ DUYỆT"
                />
              ))
            )}
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>Danh sách dấu chân</Text>
              {footprints.length > 0 && (
                <TouchableOpacity
                  style={styles.viewAllBtn}
                  onPress={() => navigation.navigate("ListFootPrint", { items: footprints })}
                >
                  <Text style={styles.viewAllText}>Xem tất cả</Text>
                  <MaterialCommunityIcons name="chevron-right" size={16} color={colors.primary} />
                </TouchableOpacity>
              )}
            </View>
            {footprintsLoading ? (
              <ActivityIndicator color={colors.primary} />
            ) : footprints.length === 0 ? (
              <Text style={styles.emptyText}>Bạn chưa để lại dấu chân nào.</Text>
            ) : (
              footprints.map((footprint) => (
                <ProfilePostItem
                  key={footprint.id}
                  icon="shoe-print"
                  title={footprint.title}
                  description={footprint.location || footprint.description}
                  rightText={formatDate(footprint.timestamp)}
                  titleFallback="Chưa có tiêu đề"
                  descriptionFallback="Đã đặt chân tại đây"
                  pendingLabel=""
                  onPress={() => navigation.navigate("PostDetail", { item: { id: footprint.postId } })}
                />
              ))
            )}
          </View>
        </ScrollView>
      </View>

      <View style={[styles.bottomActions, { paddingBottom: insets.bottom + spacing.md }]}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleLogout}>
          <Text style={styles.actionBtnText}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>

      <ProfileSidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        onApprovePress={() => {
          setSidebarVisible(false);
          navigation.navigate("AdminPost");
        }}
        onFeedbackPress={() => {
          setSidebarVisible(false);
          navigation.navigate("AdminFeedback");
        }}
        topInset={insets.top}
        approveLabel="Phê duyệt bài"
        feedbackLabel="Xem góp ý"
      />
    </View>
  );
}
