import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
  // Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { useNavigation } from "@react-navigation/native";
import ScreenHeader from "../../components/ScreenHeader";
import AsyncButton from "../../components/AsyncButton";
import { useAsyncAction } from "../../hooks/useAsyncAction";
import { useAlert } from "../../hooks/useAlert";
import AlertModal from "../../components/AlertModal";
import styles from "./PostScreen.styles";
import { colors } from "../../theme";
import { createPost } from "../../api/posts";

export default function PostScreen({ user, userProfile }) {
  const navigation = useNavigation();
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [coordinates, setCoordinates] = useState(null);
  const [note, setNote] = useState("");
  const [isPhonePublic, setIsPhonePublic] = useState(false);
  const [phone, setPhone] = useState("");
  const [savedPhone, setSavedPhone] = useState("");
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

  useEffect(() => {
    const nextPhone = userProfile?.phone || user?.phone || "";
    setSavedPhone(nextPhone);
    setPhone(nextPhone);
  }, [userProfile?.phone, user?.phone]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      showAlert("Bạn cần cấp quyền truy cập camera để chụp ảnh!");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.8,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const getLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        showAlert("Quyền truy cập vị trí bị từ chối");
        return;
      }

      let currentLoc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });

      setCoordinates({
        latitude: currentLoc.coords.latitude,
        longitude: currentLoc.coords.longitude,
      });

      let reverse = await Location.reverseGeocodeAsync({
        latitude: currentLoc.coords.latitude,
        longitude: currentLoc.coords.longitude,
      });

      if (reverse && reverse.length > 0) {
        const place = reverse[0];

        const addressParts = [
          place.name &&
          place.name !== place.street &&
          place.name !== place.streetNumber
            ? place.name
            : null,
          place.streetNumber
            ? `${place.streetNumber} ${place.street || ""}`.trim()
            : place.street,
          place.district || place.subregion,
          place.city,
          place.region,
        ].filter(Boolean);

        const uniqueParts = addressParts.reduce((acc, current) => {
          if (acc.length === 0 || !acc.includes(current)) {
            acc.push(current);
          }
          return acc;
        }, []);

        const address = uniqueParts.join(", ");
        setLocation(address || "Không thể xác định địa chỉ chi tiết");
      } else {
        setLocation(
          `${currentLoc.coords.latitude}, ${currentLoc.coords.longitude}`,
        );
      }
    } catch (e) {
      showAlert("Không thể lấy vị trí hiện tại");
    }
  };

  const locationAction = useAsyncAction();
  const savePhoneAction = useAsyncAction();
  const postAction = useAsyncAction();

  const handleSavePhoneOnly = async () => {
    if (!phone) {
      showAlert("Vui lòng nhập số điện thoại");
      return;
    }
    if (!phone.match(/^(0|\+84)\d{9}$/)) {
      showAlert("Số điện thoại không hợp lệ");
      return;
    }
    try {
      const usersCollection = process.env.EXPO_PUBLIC_FIRESTORE_USERS || "users";
      await setDoc(
        doc(db, usersCollection, user.uid),
        { phone },
        { merge: true },
      );
      setSavedPhone(phone);
    } catch (error) {
      showAlert(error.message || "Không lưu được số điện thoại");
    }
  };

  const handlePost = async () => {
    if (!user) {
      showAlert("Bạn cần đăng nhập");
      return;
    }

    try {
      const fileName = `post_${Date.now()}.jpg`;
      await createPost({
        image: { uri: image, type: "image/jpeg", fileName },
        location,
        latitude: coordinates?.latitude,
        longitude: coordinates?.longitude,
        note,
        phone: isPhonePublic ? savedPhone : null,
      });

      showAlert("Cảm ơn bạn đã thắp sáng thêm 1 điểm", {
        onConfirm: () => navigation.goBack(),
      });
      navigation.goBack();
    } catch (error) {
      showAlert(error.message || "Tạo bài thất bại");
    }
  };

  const wordCount = note
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  const isFormValid =
    image &&
    location &&
    coordinates &&
    wordCount >= 20 &&
    (!isPhonePublic || savedPhone);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Tạo điểm ghim" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.section}>
          <Text style={styles.label}>Hình ảnh</Text>
          {image ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: image }} style={styles.image} />
              <View style={styles.changeImageActions}>
                <TouchableOpacity
                  style={styles.changeImageBtn}
                  onPress={takePhoto}
                >
                  <MaterialCommunityIcons
                    name="camera"
                    size={16}
                    color={colors.white}
                  />
                  <Text style={styles.changeImageText}>Chụp lại</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.changeImageBtn}
                  onPress={pickImage}
                >
                  <MaterialCommunityIcons
                    name="image"
                    size={16}
                    color={colors.white}
                  />
                  <Text style={styles.changeImageText}>Đổi ảnh</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.imageActions}>
              <TouchableOpacity
                style={styles.imageActionBtn}
                onPress={takePhoto}
              >
                <MaterialCommunityIcons
                  name="camera"
                  size={24}
                  color={colors.primary}
                />
                <Text style={styles.imageActionText}>Chụp ảnh</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.imageActionBtn}
                onPress={pickImage}
              >
                <MaterialCommunityIcons
                  name="image"
                  size={24}
                  color={colors.primary}
                />
                <Text style={styles.imageActionText}>Chọn ảnh</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Vị trí</Text>
          <View style={styles.locationContainer}>
            <MaterialCommunityIcons
              name="map-marker"
              size={20}
              color={colors.primary}
              style={styles.locIcon}
            />
            <Text style={styles.locationText}>
              {location ? location : "Chưa lấy vị trí"}
            </Text>
          </View>
          <AsyncButton
            style={styles.locationBtn}
            onPress={() => locationAction.run(getLocation)}
            loading={locationAction.loading}
          >
            <Text style={styles.locationBtnText}>Lấy vị trí hiện tại</Text>
          </AsyncButton>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Mô tả</Text>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={4}
            placeholder="Mô tả hoàn cảnh, đặc điểm nhận dạng... (từ 20 từ )"
            placeholderTextColor={colors.gray}
            value={note}
            onChangeText={setNote}
          />
          <Text
            style={{
              fontSize: 12,
              color: wordCount >= 20 ? colors.primary : colors.gray,
              marginTop: 4,
              textAlign: "right",
            }}
          >
            {wordCount}/20 từ
          </Text>
        </View>

        <View style={styles.switchSection}>
          <View style={styles.switchLabelContainer}>
            <Text style={styles.label}>Công khai số điện thoại</Text>
            <Text style={styles.subLabel}>
              Để người khác có thể liên hệ trực tiếp hỏi chi tiết
            </Text>
          </View>
          <Switch
            value={isPhonePublic}
            onValueChange={setIsPhonePublic}
            trackColor={{
              false: colors.grayLight,
              true: colors.primary + "80",
            }}
            thumbColor={isPhonePublic ? colors.primary : colors.gray}
          />
        </View>

        {isPhonePublic && (
          <View style={styles.section}>
            {savedPhone ? (
              <View
                style={{
                  backgroundColor: colors.grayLight,
                  padding: 12,
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontSize: 16, color: colors.text }}>
                  Số liên hệ:{" "}
                  <Text style={{ fontWeight: "bold" }}>{savedPhone}</Text>
                </Text>
              </View>
            ) : (
              <View>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <TextInput
                    style={[styles.inputSingle, { flex: 1 }]}
                    placeholder="Nhập số điện thoại liên hệ"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                  />
                  <AsyncButton
                    style={{
                      backgroundColor: colors.primary,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      borderRadius: 8,
                      alignItems: "center",
                      minWidth: 80,
                    }}
                    onPress={() => savePhoneAction.run(handleSavePhoneOnly)}
                    loading={savePhoneAction.loading}
                  >
                    <Text style={{ color: colors.white, fontWeight: "bold" }}>
                      Lưu SĐT
                    </Text>
                  </AsyncButton>
                </View>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.textSecondary,
                    marginTop: 4,
                    fontStyle: "italic",
                  }}
                >
                  Vui lòng lưu số điện thoại trước khi thêm điểm ghim.
                </Text>
              </View>
            )}
          </View>
        )}

        <AsyncButton
          style={[
            styles.submitBtn,
            !isFormValid && { backgroundColor: colors.gray },
          ]}
          onPress={() => postAction.run(handlePost)}
          disabled={!isFormValid}
          loading={postAction.loading}
        >
          <Text style={styles.submitBtnText}>Thêm điểm ghim</Text>
        </AsyncButton>
      </ScrollView>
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
