import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { getMyPosts } from "../../api/posts";
import { getMyFootprints } from "../../api/footprints";
import { PROFILE_PREVIEW_LIMIT } from "../../constants";

export function useProfile(user) {
  const [postCount, setPostCount] = useState(0);
  const [footprintCount, setFootprintCount] = useState(0);
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [footprints, setFootprints] = useState([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [footprintsLoading, setFootprintsLoading] = useState(false);
  const [postsError, setPostsError] = useState('');
  const [footprintsError, setFootprintsError] = useState('');

  useEffect(() => {
    if (!user) {
      setProfile(null);
      return;
    }
    setProfile({
      name: user.displayName || "",
      email: user.email || "",
      avatarUrl: user.photoURL || "",
    });
  }, [user]);

  useEffect(() => {
    if (!user) return;
    setPostsLoading(true);
    setFootprintsLoading(true);
    setPostsError('');
    setFootprintsError('');

    getMyPosts(null, PROFILE_PREVIEW_LIMIT)
      .then((postsRes) => {
        setPosts(postsRes?.items || []);
        setPostCount(postsRes?.totalCount || 0);
      })
      .catch((err) => setPostsError(err?.message || 'Không thể tải danh sách nến.'))
      .finally(() => setPostsLoading(false));

    getMyFootprints(null, PROFILE_PREVIEW_LIMIT)
      .then((footprintsRes) => {
        setFootprints(footprintsRes?.items || []);
        setFootprintCount(footprintsRes?.totalCount || 0);
      })
      .catch((err) => setFootprintsError(err?.message || 'Không thể tải danh sách dấu chân.'))
      .finally(() => setFootprintsLoading(false));
  }, [user]);

  const logout = () => signOut(auth);

  return {
    profile,
    posts,
    footprints,
    postsLoading,
    footprintsLoading,
    logout,
    postCount,
    footprintCount,
    postsError,
    footprintsError,
    clearPostsError: () => setPostsError(''),
    clearFootprintsError: () => setFootprintsError(''),
  };
}
