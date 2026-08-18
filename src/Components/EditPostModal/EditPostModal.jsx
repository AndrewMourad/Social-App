import React, { useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function EditPostModal({
  postId,
  initialBody,
  initialImage,
  onClose,
}) {
  const [bodyText, setBodyText] = useState(initialBody || "");
  const [newImage, setNewImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(initialImage || null);
  const queryClient = useQueryClient();

  const { mutate: updatePost, isPending: isSaving } = useMutation({
    mutationFn: () => {
      const formData = new FormData();
      formData.append("body", bodyText);
      if (newImage) formData.append("image", newImage);

      return axios.put(
        `https://route-posts.routemisr.com/posts/${postId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getPosts"] });
      queryClient.invalidateQueries({ queryKey: ["getProfilePosts"] });
      queryClient.invalidateQueries({ queryKey: ["getSinglePost", postId] });
      onClose();
    },
  });

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setNewImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function handleSave(e) {
    e.preventDefault();
    if (!bodyText.trim() && !imagePreview) return;
    updatePost();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
      <form
        onSubmit={handleSave}
        className="bg-white border-base border-ink shadow-hard-lg w-full max-w-md p-5"
      >
        <h3 className="font-space font-bold text-lg text-ink mb-4">
          Edit Post
        </h3>

        <textarea
          value={bodyText}
          onChange={(e) => setBodyText(e.target.value)}
          rows={4}
          placeholder="Write a post..."
          className="input w-full px-3 py-2 text-sm font-inter resize-none mb-3"
        />

        {imagePreview && (
          <img
            src={imagePreview}
            alt="Post"
            className="border-2 border-ink max-h-48 w-full object-cover mb-3"
          />
        )}

        <label className="interactive-on-white flex items-center justify-center gap-2 px-3 py-2 font-space font-bold text-sm text-ink cursor-pointer mb-5">
          <i className="fas fa-image" />
          <span>{imagePreview ? "Change image" : "Add image"}</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="interactive-on-white px-4 py-2 font-space font-bold text-sm bg-white text-ink disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving || (!bodyText.trim() && !imagePreview)}
            className="interactive-on-white px-4 py-2 font-space font-bold text-sm bg-yellow text-ink disabled:opacity-40"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
