import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, spacing, radius, font } from "../../theme";
import { useAlert } from "../../hooks/useAlert";
import { useAsyncAction } from "../../hooks/useAsyncAction";
import { useProfile } from "./useProfile";
import AlertModal from "../../components/alertmodal/AlertModal";
import ScreenHeader from "../../components/screenheader/ScreenHeader";
import AsyncButton from "../../components/asyncbutton/AsyncButton";
import styles from "./ProfileScreen.styles";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatDate, formatDateOnly } from "../../utils/date";

export default function ProfileScreen({ user, userProfile, navigation, isAdmin }) {
  const insets = useSafeAreaInsets();
  const { profile, postCount, footprintCount, footprints, phone, setPhone, posts, postsLoading, savePhone, logout } =
    useProfile(user, userProfile);
  const [editing, setEditing] = useState(false);
  const savePhoneAction = useAsyncAction();
  const {
    visible,
    message,
    showAlert,
    hideAlert,
    confirmText,
    cancelText,
    showCancel,
    onConfirm,
    onCancel,
  } = useAlert();

  const isSaveDisabled = phone.trim() === (profile?.phone || "").trim();

  const handleSavePhone = async () => {
    try {
      await savePhoneAction.run(() => savePhone(phone, showAlert));
      setEditing(false);
    } catch (err) {
      showAlert(err?.message || "Không lưu được số điện thoại");
    }
  };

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
        <ScreenHeader title="Hồ sơ" />

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.avatarSection}>
            <Image
              source={{
                uri:
                  user?.photoURL ||
                  profile.avatarUrl ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png",
              }}
              style={styles.avatar}
            />
            <Text style={styles.name}>
              {user?.displayName || profile.name || "Người dùng"}
            </Text>
            <Text style={styles.email}>
              {user?.email || profile.email || ""}
            </Text>
            <Text style={styles.joinDate}>Tham gia từ: {joinDate}</Text>

            <View style={styles.statsContainer}>
              <View style={styles.statsRow}>
                <MaterialCommunityIcons name="candle" size={20} color={colors.primary} style={styles.statsIcon} />
                <Text style={styles.statsLabel}>Thắp đèn:</Text>
                <Text style={styles.statsValue}>{postCount}</Text>
              </View>
              <View style={styles.statsRow}>
                <MaterialCommunityIcons name="shoe-print" size={20} color={colors.primary} style={styles.statsIcon} />
                <Text style={styles.statsLabel}>Dấu chân:</Text>
                <Text style={styles.statsValue}>{footprintCount}</Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Số điện thoại</Text>
            {editing ? (
              <View style={styles.editRow}>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholder="Nhập số điện thoại"
                  placeholderTextColor={colors.gray}
                  autoFocus
                />
                <AsyncButton
                  style={[styles.saveBtn, isSaveDisabled && styles.saveBtnDisabled]}
                  onPress={handleSavePhone}
                  disabled={isSaveDisabled}
                  loading={savePhoneAction.loading}
                >
                  <Text style={[styles.saveBtnText, isSaveDisabled && styles.saveBtnTextDisabled]}>Lưu</Text>
                </AsyncButton>
              </View>
            ) : (
              <View style={styles.phoneRow}>
                <Text style={styles.phoneText}>{profile.phone || "Chưa cập nhật"}</Text>
                <TouchableOpacity onPress={() => setEditing(true)}>
                  <Text style={styles.editText}>{profile.phone ? "Đổi số" : "Thêm"}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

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
                <View key={post.id} style={styles.postItem}>
                  <View style={styles.postIconWrapper}>
                    <MaterialCommunityIcons name="candle" size={24} color={colors.primary} />
                  </View>
                  <View style={styles.postInfo}>
                    <View style={styles.postTitleRow}>
                      <Text style={styles.postTitle} numberOfLines={1}>{post.title || "Chưa có tiêu đề"}</Text>
                      {post.status === 0 && (
                        <View style={[styles.statusTag, styles.statusPending]}>
                          <Text style={[styles.statusText, styles.statusPendingText]}>CHỜ DUYỆT</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.postDesc} numberOfLines={1}>{post.description || "Chưa có mô tả"}</Text>
                  </View>
                </View>
              ))
            )}
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>Danh sách dấu chân</Text>
              <TouchableOpacity
                style={styles.viewAllBtn}
                onPress={() => navigation.navigate("ListFootPrint", { items: footprints })}>
                <Text style={styles.viewAllText}>Xem tất cả</Text>
                <MaterialCommunityIcons name="chevron-right" size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
            {footprints.length === 0 ? (
              <Text style={styles.emptyText}>Bạn chưa để lại dấu chân nào.</Text>
            ) : (
              footprints.map((footprint) => (
                <TouchableOpacity
                  key={footprint.id}
                  style={styles.postItem}
                  onPress={() => navigation.navigate("PostDetail", { item: { id: footprint.postId } })}
                >
                  <View style={styles.postIconWrapper}>
                    <MaterialCommunityIcons name="shoe-print" size={24} color={colors.primary} />
                  </View>
                  <View style={styles.postInfo}>
                    <View style={styles.postTitleRow}>
                      <Text style={styles.postTitle} numberOfLines={1}>
                        {footprint.title}
                      </Text>
                      <Text style={styles.postTime}>
                        {formatDate(footprint.timestamp)}
                      </Text>
                    </View>
                    <Text style={styles.postDesc} numberOfLines={1}>
                      {footprint.location || footprint.description || "Đã đặt chân tại đây"}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {isAdmin && (
        <TouchableOpacity
          style={[styles.adminFloatingBtn, { bottom: insets.bottom + spacing.lg }]}
          onPress={() => navigation.navigate("AdminPost")}
        >
          <MaterialCommunityIcons name="shield-account" size={28} color={colors.white} />
        </TouchableOpacity>
      )}

      <AlertModal
        visible={visible}
        message={message}
        onClose={hideAlert}
        onConfirm={onConfirm}
        onCancel={onCancel}
        confirmText={confirmText}
        cancelText={cancelText}
        showCancel={showCancel}
      />
    </View>
  );
}
