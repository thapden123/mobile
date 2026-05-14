import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Modal,
  Image,
  TextInput,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import OSMMap from "../../components/osm/OSMMap";
import AsyncButton from "../../components/asyncbutton/AsyncButton";
import AlertModal from "../../components/alertmodal/AlertModal";
import { useAsyncAction } from "../../hooks/useAsyncAction";
import { useAlert } from "../../hooks/useAlert";
import { useLocation } from "../../hooks/useLocation";
import { getPostPins, getPostDetail } from '../../api/posts';
import { colors } from "../../theme";
import styles from "./MapScreen.styles";

export default function MapScreen({ navigation, route, user }) {
  const focusParams = route?.params;

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const mapRef = useRef(null);
  const fetchingRef = useRef(false);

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
  const gps = useAsyncAction();
  const search = useAsyncAction();
  const { coordinates, fetchLocation } = useLocation();

  useEffect(() => {
    if (coordinates && mapRef.current?.setUserLocation) {
      mapRef.current.setUserLocation(
        coordinates.latitude,
        coordinates.longitude,
      );
    }
  }, [coordinates]);

  useEffect(() => {
    if (
      !focusParams?.focusId ||
      !focusParams?.latitude ||
      !focusParams?.longitude
    )
      return;
    const timer = setTimeout(() => {
      mapRef.current?.focusPin(
        focusParams.focusId,
        focusParams.latitude,
        focusParams.longitude,
      );
    }, 600);
    return () => clearTimeout(timer);
  }, [focusParams]);

  const fetchPins = useCallback(async (bbox) => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;
    try {
      const { swLat, swLng, neLat, neLng } = bbox;
      const data = await getPostPins(swLat, swLng, neLat, neLng);
      mapRef.current?.loadPins(data);
    } catch {
    } finally {
      fetchingRef.current = false;
    }
  }, []);

  const handlePinPress = useCallback(async (pin) => {
    if (!user) { setShowLoginModal(true); return; }
    mapRef.current?.focusPin(pin.id, pin.latitude, pin.longitude);
    
    // Tự động chuyển sang màn hình chi tiết
    try {
      const fullDetail = await getPostDetail(pin.id);
      navigation.navigate('PostDetail', { item: fullDetail });
    } catch (err) {
      console.error("Lỗi khi lấy chi tiết:", err);
    }
  }, [user, navigation]);

  const handleBoundsChange = useCallback(
    (bbox) => {
      fetchPins(bbox);
    },
    [fetchPins],
  );

  const handlePost = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    navigation.navigate("Post");
  };

  const handleSearch = async () => {
    const keyword = searchQuery.trim();
    if (!keyword) {
      showAlert("Nhập từ khoá để tìm kiếm.");
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(keyword)}`,
        { headers: { Accept: "application/json", "User-Agent": "lanh-app" } },
      );
      const data = await res.json();
      if (!data?.length) {
        showAlert("Không tìm thấy địa điểm phù hợp.");
        return;
      }
      mapRef.current?.flyTo(
        parseFloat(data[0].lat),
        parseFloat(data[0].lon),
        16,
      );
    } catch {
      showAlert("Tìm kiếm thất bại.");
    }
  };

  return (
    <View style={styles.container}>
      <OSMMap
        ref={mapRef}
        markers={[]}
        initialCenter={{ lat: 10.8231, lng: 106.6297 }}
        zoom={12}
        onMarkerPress={handlePinPress}
        onBoundsChange={handleBoundsChange}
      />

      <View style={styles.topBar}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => search.run(handleSearch)}
            returnKeyType="search"
            placeholderTextColor="#999"
          />
        </View>

        <AsyncButton
          style={styles.gpsBtn}
          onPress={() => gps.run(fetchLocation)}
          loading={gps.loading}
          indicatorColor={colors.primary}
        >
          <MaterialIcons name="my-location" size={24} color={colors.primary} />
        </AsyncButton>

        {user ? (
          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => navigation.navigate("Profile")}
          >
            <Image
              source={{
                uri:
                  user.photoURL ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png",
              }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.loginBtnText}>Đăng nhập</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity style={styles.postButton} onPress={handlePost}>
        <Text style={styles.postButtonText}>+ Thắp đèn</Text>
      </TouchableOpacity>

      <Modal visible={showLoginModal} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Yêu cầu đăng nhập</Text>
            <Text style={styles.modalSubtitle}>
              Bạn cần đăng nhập để thực hiện chức năng này
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowLoginModal(false);
                navigation.navigate("Login");
              }}
            >
              <Text style={styles.modalButtonText}>Đăng nhập</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowLoginModal(false)}>
              <Text style={styles.modalSkip}>Để sau</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
