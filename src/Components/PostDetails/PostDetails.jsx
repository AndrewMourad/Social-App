import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useParams } from "react-router-dom";
import PostCard from "../PostCard/PostCard";
import { Spinner } from "@heroui/react";

export default function PostDetails() {
  const { id } = useParams();

  function getPostDetails() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: [`getSinglePost`, id],
    queryFn: getPostDetails,
  });
  if (isLoading) {
    return (
      <p className="text-center font-space font-bold p-10 text-white">
        <Spinner color="warning" />
      </p>
    );
  }
  if (isError) {
    return (
      <p className="text-center font-space font-bold p-10 text-red-400">
        {error.message}
      </p>
    );
  }
  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6 p-4">
      <PostCard post={data?.data.data.post} isSinglePost={true} />
    </div>
  );
}
