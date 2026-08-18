import React, { useContext, useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Avatar } from "@heroui/react";
import { AuthContext } from "../../Context/AuthContext";
import { Link } from "react-router-dom";

export default function CreatePostCard() {
  const [postBody, setPostBody] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const queryClient = useQueryClient();
  let { userData } = useContext(AuthContext);

  const { mutate: createPost, isPending } = useMutation({
    mutationFn: (formData) => {
      return axios.post("https://route-posts.routemisr.com/posts", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getPosts"] });
      resetForm();
    },
  });

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setPostImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setPostImage(null);
    setImagePreview(null);
    setFileInputKey((prev) => prev + 1);
  }

  function resetForm() {
    setPostBody("");
    removeImage();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!postBody.trim() && !postImage) return;

    const formData = new FormData();
    formData.append("body", postBody);
    if (postImage) formData.append("image", postImage);

    createPost(formData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border-base border-ink shadow-hard p-5"
    >
      {imagePreview && (
        <div className="relative w-fit mb-4">
          <img
            src={imagePreview}
            alt="Preview"
            className="border-2 border-ink max-h-40 object-cover"
          />
          <button
            type="button"
            onClick={removeImage}
            className="interactive-on-white absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center bg-pink text-ink font-bold text-xs"
          >
            ✕
          </button>
        </div>
      )}

      <div className="flex items-start gap-3 mb-4">
        <Link to="/profile">
          <img
            src={userData.photo}
            alt={userData.name}
            className="h-12 w-12 border-2 border-ink object-cover interactive-on-white"
          />
        </Link>
        <div
          className="grid flex-1 after:content-[attr(data-value)_'_'] after:whitespace-pre-wrap after:invisible after:[grid-area:1/1/2/2] after:px-3 after:py-2 after:text-sm"
          data-value={postBody}
        >
          <textarea
            value={postBody}
            onChange={(e) => setPostBody(e.target.value)}
            placeholder="Write a post..."
            rows={1}
            className="input resize-none overflow-hidden px-3 py-2 text-sm [grid-area:1/1/2/2]"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <label
          htmlFor="post-image"
          className="interactive-on-white px-3 py-2 font-space font-bold text-sm bg-white text-ink flex items-center justify-center cursor-pointer flex-1"
        >
          <i className="fas fa-image" />
        </label>
        <input
          key={fileInputKey}
          id="post-image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        <button
          type="submit"
          disabled={(!postBody.trim() && !postImage) || isPending}
          className="interactive-on-white px-4 py-2 font-space font-bold text-sm bg-yellow text-ink disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isPending ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
}
