import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import ScreenHeader from '../../components/screenheader/ScreenHeader';
import AsyncButton from '../../components/asyncbutton/AsyncButton';
import { useAlert } from '../../hooks/useAlert';
import { useAsyncAction } from '../../hooks/useAsyncAction';
import { createFeedback } from '../../api/feedbacks';
import { colors } from '../../theme';
import styles from './FeedbackScreen.styles';

export default function FeedbackScreen({ navigation }) {
  const [content, setContent] = useState('');
  const { loading, run } = useAsyncAction();
  const { showAlert } = useAlert();

  const trimContent = (value) => value.trim();
  const countWords = (value) => {
    const trimmed = trimContent(value);
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const wordCount = countWords(content);
  const isValid = wordCount >= 10 && wordCount <= 1000;

  const handleSubmit = async () => {
    const trimmed = trimContent(content);
    if (!trimmed) {
      showAlert('Vui lòng nhập nội dung góp ý.');
      return;
    }
    if (wordCount < 10) {
      showAlert('Góp ý phải có ít nhất 10 từ.');
      return;
    }
    if (wordCount > 1000) {
      showAlert('Góp ý không được vượt quá 1000 từ.');
      return;
    }
    try {
      await run(() => createFeedback(trimmed));
      showAlert('Cảm ơn bạn đã góp ý!', {
        onConfirm: () => navigation.goBack(),
      });
      setContent('');
    } catch (err) {
      showAlert(err?.message || 'Gửi góp ý thất bại.');
    }
  };

  const handleChange = (value) => {
    setContent(value);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Góp ý" />

      <View style={styles.content}>
        <TextInput
          style={styles.input}
          value={content}
          onChangeText={handleChange}
          placeholder="Góp ý của bạn..."
          placeholderTextColor={colors.gray}
          multiline
          textAlignVertical="top"
        />
        <Text style={styles.counterText}>{wordCount}/1000 từ</Text>
        <View style={styles.rulesBox}>
          <Text style={styles.rulesItem}>- Tối thiểu 10 từ, tối đa 1000 từ.</Text>
          <Text style={styles.rulesItem}>- Không dùng từ ngữ phản cảm hoặc công kích.</Text>
          <Text style={styles.rulesItem}>- Vui lòng mô tả rõ vấn đề hoặc đề xuất cải thiện.</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <AsyncButton
          style={styles.submitBtn}
          onPress={handleSubmit}
          loading={loading}
          disabled={!isValid}
        >
          <Text style={styles.submitText}>Gửi góp ý</Text>
        </AsyncButton>
      </View>

    </View>
  );
}
