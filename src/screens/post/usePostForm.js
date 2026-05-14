import { useState } from 'react';
import { createPost } from '../../api/posts';

export function usePostForm(user) {
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [isPhonePublic, setIsPhonePublic] = useState(false);
  const [phone, setPhone] = useState('');

  const wordCount = (str) =>
    str.trim().split(/\s+/).filter(w => w.length > 0).length;

  const isFormValid =
    image &&
    title &&
    note &&
    wordCount(title) >= 5 && wordCount(title) <= 10 &&
    wordCount(note) >= 5 && wordCount(note) <= 20 &&
    (!isPhonePublic || phone.trim());

  const submitPost = async (locationData) => {
    if (!user) throw new Error('Bạn cần đăng nhập');
    const fileName = `post_${Date.now()}.jpg`;
    await createPost({
      image: { uri: image, type: 'image/jpeg', fileName },
      location: locationData.location,
      latitude: locationData.coordinates?.latitude,
      longitude: locationData.coordinates?.longitude,
      title,
      note,
      phone: isPhonePublic ? phone.trim() : null,
    });
  };

  return {
    image, setImage,
    title, setTitle,
    note, setNote,
    isPhonePublic, setIsPhonePublic,
    phone, setPhone,
    isFormValid,
    wordCount,
    submitPost,
  };
}