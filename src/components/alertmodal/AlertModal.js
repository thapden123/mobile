import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from './AlertModal.styles';

export default function AlertModal({
  visible,
  message,
  onClose,
  onConfirm,
  onCancel,
  confirmText = 'OK',
  cancelText = 'Huỷ',
  showCancel = false,
}) {
  const handleConfirm = onConfirm || onClose;
  const handleCancel = onCancel || onClose;

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            {showCancel && (
              <TouchableOpacity style={styles.button} onPress={handleCancel}>
                <Text style={styles.buttonText}>{cancelText}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.button} onPress={handleConfirm}>
              <Text style={styles.buttonText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
