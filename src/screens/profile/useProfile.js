import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../../config/firebase";
import { getMyPosts } from "../../api/posts";
import { getMyFootprints } from "../../api/footprints";
import { PROFILE_PREVIEW_LIMIT } from "../../constants";

export function useProfile(user, userProfile) {
  const [postCount, setPostCount] = useState(0);
  const [footprintCount, setFootprintCount] = useState(0);
  const [profile, setProfile] = useState(null);
  const [phone, setPhone] = useState("");
  const [posts, setPosts] = useState([]);
  const [footprints, setFootprints] = useState([]);
  const [postsLoading, setPostsLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setPhone("");
      return;
    }
    const savedPhone = userProfile?.phone || "";
    setProfile({
      name: userProfile?.name || user.displayName || "",
      email: userProfile?.email || user.email || "",
      avatarUrl: userProfile?.avatarUrl || user.photoURL || "",
      phone: savedPhone,
    });
    setPhone(savedPhone);
  }, [user, userProfile]);

  useEffect(() => {
    if (!user) return;
    setPostsLoading(true);
    Promise.all([getMyPosts(null, PROFILE_PREVIEW_LIMIT), getMyFootprints(null, PROFILE_PREVIEW_LIMIT)])
      .then(([postsRes, footprintsRes]) => {
        setPosts(postsRes?.items || []);
        setFootprints(footprintsRes?.items || []);
        setPostCount(postsRes?.totalCount || 0);
        setFootprintCount(footprintsRes?.totalCount || 0);
      })
      .catch((err) => console.error(err))
      .finally(() => setPostsLoading(false));
  }, [user]);

  const savePhone = async (nextPhone, showAlert) => {
    const currentPhone = (profile?.phone || "").trim();
    nextPhone = nextPhone.trim();
    if (nextPhone === currentPhone) {
      showAlert("Số điện thoại chưa thay đổi");
      return;
    }
    if (!nextPhone.match(/^(0|\+84)\d{9}$/)) {
      showAlert("Số điện thoại không hợp lệ");
      return;
    }
    if (!user?.uid) {
      showAlert("Không tìm thấy người dùng");
      return;
    }

    const usersCollection = process.env.EXPO_PUBLIC_FIRESTORE_USERS || "users";
    await setDoc(
      doc(db, usersCollection, user.uid),
      { phone: nextPhone },
      { merge: true },
    );
    setProfile((prev) => ({ ...prev, phone: nextPhone }));
    setPhone(nextPhone);
  };

  const logout = () => signOut(auth);

  return {
    profile,
    phone,
    setPhone,
    posts,
    footprints,
    postsLoading,
    savePhone,
    logout,
    postCount,
    footprintCount,
  };
}
