import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PostCard from "../PostCard/PostCard";
import { Spinner } from "@heroui/react";

export default function Profile() {
  const { userId } = useParams();
  const { userData } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const targetUserId = userId || userData?._id;
  const isOwnProfile = targetUserId === userData?._id;

  function getUserProfile() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${targetUserId}/profile`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  function getProfilePosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${targetUserId}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  const { isLoading: profileLoading, data: profileRes } = useQuery({
    queryKey: ["getUserProfile", targetUserId],
    queryFn: getUserProfile,
    enabled: !!targetUserId,
  });

  const { isLoading: postsLoading, data: postsRes } = useQuery({
    queryKey: ["getProfilePosts", targetUserId],
    queryFn: getProfilePosts,
    enabled: !!targetUserId,
  });

  const profile = isOwnProfile ? userData : profileRes?.data.data.user;
  const isFollowing = profileRes?.data.data.isFollowing;

  const { mutate: toggleFollow, isPending: isFollowLoading } = useMutation({
    mutationFn: () =>
      axios.put(
        `https://route-posts.routemisr.com/users/${targetUserId}/follow`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["getUserProfile", targetUserId],
      });
    },
  });

  if (profileLoading || postsLoading) {
    return (
      <p className="text-center font-space font-bold p-10 text-white">
        <Spinner color="warning" />
      </p>
    );
  }

  return (
    <>
      <div className="relative mx-auto bg-surface shadow-hard-sm overflow-hidden animate-fade-in border-b-4 border-pink">
        <div
          className="h-40 bg-cover bg-center cover-gradient-fallback"
          style={{
            backgroundImage: profile?.cover
              ? `url("${profile.cover}")`
              : undefined,
          }}
        />

        <div className="relative px-6 -mt-20 pb-8">
          <img
            className="w-32 h-32 rounded-full border-4 border-white mx-auto shadow-md object-cover"
            src={profile?.photo}
            alt="Profile Picture"
          />

          <div className="text-center mt-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              {profile?.name}
            </h2>
          </div>

          <div className="flex justify-center mt-6 space-x-4 border-t pt-6 border-gray-100">
            <div className="text-center">
              <p className="font-bold text-lg text-gray-800">
                {profile?.followersCount}
              </p>
              <p className="text-gray-500 text-sm">Followers</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg text-gray-800">
                {profile?.followingCount}
              </p>
              <p className="text-gray-500 text-sm">Following</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-lg text-gray-800">
                {profile?.bookmarksCount}
              </p>
              <p className="text-gray-500 text-sm">Bookmarks</p>
            </div>
          </div>

          {!isOwnProfile && (
            <div className="mt-8">
              <button
                onClick={() => toggleFollow()}
                disabled={isFollowLoading}
                className={`interactive mt-6 mb-2 w-full font-space font-bold rounded-none py-3 disabled:opacity-40 ${
                  isFollowing ? "bg-white text-ink" : "bg-yellow text-ink"
                }`}
              >
                {isFollowLoading ? "..." : isFollowing ? "Unfollow" : "Follow"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="w-1/2 mx-auto flex flex-col gap-6 mt-4">
        {postsRes?.data.data.posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
