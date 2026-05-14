import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal } from 'react-native';
import AsyncButton from '../asyncbutton/AsyncButton';
import { useAsyncAction } from '../../hooks/useAsyncAction';
import { useAlert } from '../../hooks/useAlert';
import AlertModal from '../alertmodal/AlertModal';
import styles from './PhoneModal.styles';

export default function PhoneModal({ visible, onClose, onSuccess, onSave }) {
  const [phone, setPhone] = useState('');
  const { loading, run } = useAsyncAction();
  const { visible: alertVisible, message, showAlert, hideAlert } = useAlert();

  const handleSave = async () => {
    if (!phone || phone.length < 9) {
      showAlert('Vui lòng nhập số điện thoại hợp lệ!');
      return;
    }
    if (!onSave) {
      showAlert('Không có handler lưu số điện thoại');
      return;
    }
    try {
      await onSave(phone);
      onSuccess(phone);
      onClose();
    } catch (err) {
      showAlert(err?.message || 'Không lưu được số điện thoại');
    }
  };

  return (
    <>
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>Thêm số điện thoại</Text>
            <Text style={styles.subtitle}>Bạn cần có số điện thoại để đăng bài cứu trợ</Text>

            <TextInput
              style={styles.input}
              placeholder="Số điện thoại (+84...)"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <AsyncButton style={styles.button} onPress={() => run(handleSave)} loading={loading}>
              <Text style={styles.buttonText}>Lưu</Text>
            </AsyncButton>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.skip}>Để sau</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <AlertModal visible={alertVisible} message={message} onClose={hideAlert} />
    </>
  );
}

