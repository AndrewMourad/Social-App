import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";
import EditPostModal from "../EditPostModal/EditPostModal";

export default function DropDownAction({ postId, body, image }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const dropdownRef = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { mutate: deletePost, isPending: isDeleting } = useMutation({
    mutationFn: () =>
      axios.delete(`https://route-posts.routemisr.com/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getPosts"] });
      queryClient.invalidateQueries({ queryKey: ["getProfilePosts"] });
      setShowDeleteConfirm(false);
    },
  });

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="interactive-on-white flex items-center justify-center w-9 h-9 text-ink"
        aria-label="Post options"
        aria-expanded={isOpen}
      >
        <i className="fas fa-ellipsis-v" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-40 bg-white border-2 border-ink shadow-hard-sm z-10">
          <button
            onClick={() => {
              setShowEditModal(true);
              setIsOpen(false);
            }}
            className="interactive-on-white flex items-center gap-2 w-full px-3 py-2 font-space font-bold text-sm text-ink text-left"
          >
            <i className="fas fa-pen" />
            <span>Edit</span>
          </button>
          <button
            onClick={() => {
              setShowDeleteConfirm(true);
              setIsOpen(false);
            }}
            className="interactive-on-white flex items-center gap-2 w-full px-3 py-2 font-space font-bold text-sm bg-yellow text-ink text-left"
          >
            <i className="fas fa-trash" />
            <span>Delete</span>
          </button>
        </div>
      )}

      {showDeleteConfirm && (
        <ConfirmDialog
          title="Delete Post"
          message="Are you sure you want to delete this post? This can't be undone."
          confirmText="Delete"
          isLoading={isDeleting}
          onConfirm={() => deletePost()}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}

      {showEditModal && (
        <EditPostModal
          postId={postId}
          initialBody={body}
          initialImage={image}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
}
