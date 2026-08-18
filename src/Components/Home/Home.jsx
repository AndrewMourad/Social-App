import axios from "axios";
import React, { useEffect, useState } from "react";
import PostCard from "../PostCard/PostCard";
import { Spinner } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import CreatePostCard from "../CreatePostCard/CreatePostCard";

export default function Home() {
  // const [allPosts, setallPosts] = useState([]);
  // const [error, seterror] = useState(null);
  // const [isError, setisError] = useState(false);
  // const [isLoading, setisLoading] = useState(true);

  // function getPosts() {
  //   axios
  //     .get("https://route-posts.routemisr.com/posts", {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem("token")}`,
  //       },
  //     })
  //     .then((response) => {
  //       setallPosts(response.data.data.posts);
  //     })
  //     .catch((error) => {
  //       seterror("ERROR: no posts found!");
  //       setisError(true);
  //     })
  //     .finally(() => {
  //       setisLoading(false);
  //     });
  // }

  // useEffect(() => {
  //   getPosts();
  // }, []);

  function getAllPosts() {
    return axios.get(`https://route-posts.routemisr.com/posts`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [`getPosts`],
    queryFn: getAllPosts,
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
      <CreatePostCard />
      {data?.data.data.posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}
