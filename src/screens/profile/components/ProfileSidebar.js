import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Modal, Animated, Dimensions } from "react-native";
import { spacing } from "../../../theme";
import styles from "../ProfileScreen.styles";

export default function ProfileSidebar({
  visible,
  onClose,
  onApprovePress,
  onFeedbackPress,
  topInset,
  title,
  approveLabel,
  feedbackLabel,
}) {
  const sidebarWidth = Dimensions.get("window").width * 0.7;
  const sidebarTranslateX = useRef(new Animated.Value(sidebarWidth)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  const closeSidebar = () => {
    Animated.parallel([
      Animated.timing(sidebarTranslateX, {
        toValue: sidebarWidth,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 90,
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  };

  useEffect(() => {
    if (!visible) return;
    Animated.parallel([
      Animated.timing(sidebarTranslateX, {
        toValue: 0,
        duration: 140,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
    ]).start();
  }, [backdropOpacity, sidebarTranslateX, visible]);

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={closeSidebar}>
      <View style={styles.sidebarOverlay}>
        <Animated.View style={[styles.sidebarBackdrop, { opacity: backdropOpacity }]}>
          <TouchableOpacity
            style={styles.sidebarBackdropTouchable}
            activeOpacity={1}
            onPress={closeSidebar}
          />
        </Animated.View>
        <Animated.View
          style={[
            styles.sidebar,
            { paddingTop: topInset + spacing.lg, transform: [{ translateX: sidebarTranslateX }] },
          ]}
        >
          <Text style={styles.sidebarTitle}>{title}</Text>
          <TouchableOpacity style={styles.sidebarBtn} onPress={onApprovePress}>
            <Text style={styles.sidebarBtnText}>{approveLabel}</Text>
          </TouchableOpacity>
          <View style={styles.sidebarDivider} />
          <TouchableOpacity style={styles.sidebarBtn} onPress={onFeedbackPress}>
            <Text style={styles.sidebarBtnText}>{feedbackLabel}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}
