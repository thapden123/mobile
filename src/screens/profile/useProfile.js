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

    getMyPosts(null, PROFILE_PREVIEW_LIMIT)
      .then((postsRes) => {
        setPosts(postsRes?.items || []);
        setPostCount(postsRes?.totalCount || 0);
      })
      .catch((err) => console.error(err))
      .finally(() => setPostsLoading(false));

    getMyFootprints(null, PROFILE_PREVIEW_LIMIT)
      .then((footprintsRes) => {
        setFootprints(footprintsRes?.items || []);
        setFootprintCount(footprintsRes?.totalCount || 0);
      })
      .catch((err) => console.error(err))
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
  };
}
