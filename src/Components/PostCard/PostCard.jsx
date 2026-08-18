import React, { useContext } from "react";
import { timeAgo } from "../../utils/timeAgo";
import { Link } from "react-router-dom";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useRef } from "react";
import DropDownAction from "../DropDownAction/DropDownAction";
import { AuthContext } from "../../Context/AuthContext";

export default function PostCard({ post, isSinglePost = false }) {
  const {
    user,
    body,
    image,
    createdAt,
    likesCount,
    commentsCount,
    sharesCount,
    topComment,
    id,
  } = post;

  const [commentText, setCommentText] = useState("");
  const [commentImage, setCommentImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const queryClient = useQueryClient();
  const { userData } = useContext(AuthContext);

  const { mutate: addComment } = useMutation({
    mutationFn: (formData) => {
      return axios.post(
        `https://route-posts.routemisr.com/posts/${id}/comments`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getPostComments", id] });
    },
  });

  function handleCommentSubmit(e) {
    e.preventDefault();
    if (!commentText.trim() && !commentImage) return;

    const formData = new FormData();
    formData.append("content", commentText);
    if (commentImage) formData.append("image", commentImage);

    addComment(formData);
    removeImage();
  }

  function getPostComments() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`, {
      params: { limit: 10 },
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setCommentImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setCommentImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const { data, isLoading: commentsLoading } = useQuery({
    queryKey: ["getPostComments", id],
    queryFn: getPostComments,
    enabled: isSinglePost,
  });

  const allComments = data?.data.data.comments;

  function LikePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${post.id}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  const {
    isPending: likePending,
    isError,
    mutate: handleLikePost,
    data: likeData,
  } = useMutation({
    mutationFn: LikePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`getPosts`] });
      queryClient.invalidateQueries({ queryKey: [`getProfilePosts`] });
      queryClient.invalidateQueries({ queryKey: [`getSinglePost`, post.id] });
    },
  });

  console.log(likeData);

  return (
    <article className="bg-white border-base border-ink shadow-hard p-5">
      <header className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-ink justify-between">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${user._id}`}>
            <img
              src={user.photo}
              alt={user.name}
              className="h-12 w-12 border-2 border-ink object-cover"
            />
          </Link>
          <div>
            <Link to={`/profile/${user._id}`}>
              <p className="font-space font-bold text-ink">{user.name}</p>
            </Link>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-wide">
              @{user.username} ·{" "}
              {isSinglePost ? (
                <span>{timeAgo(createdAt)}</span>
              ) : (
                <Link
                  className="transition hover:bg-yellow hover:shadow-hard-sm-hover"
                  to={`/postdetails/${id}`}
                >
                  {timeAgo(createdAt)}
                </Link>
              )}
            </p>
          </div>
        </div>
        {userData?._id === post.user._id && (
          <div>
            <DropDownAction postId={id} body={body} image={image} />
          </div>
        )}
      </header>

      {body && (
        <p className="font-inter text-ink mb-3 leading-relaxed whitespace-pre-line">
          {body}
        </p>
      )}

      {image && (
        <img
          src={image}
          alt="Post"
          className="border-2 border-ink max-h-96 w-full object-cover mb-4"
        />
      )}

      {(likesCount > 0 || commentsCount > 0 || sharesCount > 0) && (
        <div className="flex gap-4 text-xs font-mono text-gray-600 mb-3 pb-3 border-b-2 border-ink">
          {likesCount > 0 && <span>{likesCount} likes</span>}
          {commentsCount > 0 &&
            (isSinglePost ? (
              <span>{commentsCount} comments</span>
            ) : (
              <Link
                to={`/postdetails/${id}`}
                className="transition hover:bg-yellow hover:shadow-hard-sm-hover"
              >
                {commentsCount} comments
              </Link>
            ))}
          {sharesCount > 0 && <span>{sharesCount} shares</span>}
        </div>
      )}

      <div className="flex justify-between pt-1">
        <button
          onClick={handleLikePost}
          className={`interactive-on-white flex items-center gap-2 px-4 py-2 font-space font-bold text-sm ${likeData?.data.data.liked ? `bg-pink` : `bg-white`} text-ink`}
        >
          <i className="fas fa-thumbs-up" />
          <span>Like</span>
        </button>
        {isSinglePost ? (
          <button className="interactive-on-white flex items-center gap-2 px-4 py-2 font-space font-bold text-sm bg-white text-ink">
            <i className="fas fa-comment" />
            <span>Comment</span>
          </button>
        ) : (
          <Link to={`/postdetails/${id}`}>
            <button className="interactive-on-white flex items-center gap-2 px-4 py-2 font-space font-bold text-sm bg-white text-ink">
              <i className="fas fa-comment" />
              <span>Comment</span>
            </button>
          </Link>
        )}
        <button className="interactive-on-white flex items-center gap-2 px-4 py-2 font-space font-bold text-sm bg-white text-ink">
          <i className="fas fa-share" />
          <span>Share</span>
        </button>
      </div>

      {!isSinglePost && topComment && (
        <div className="mt-4 pt-4 border-t-2 border-ink flex items-start gap-2">
          <img
            src={topComment.commentCreator.photo}
            alt={topComment.commentCreator.name}
            className="h-8 w-8 border-2 border-ink object-cover shrink-0"
          />
          <div className="bg-surface-2 border-2 border-ink px-3 py-2 flex-1">
            <p className="font-space font-bold text-xs text-ink">
              {topComment.commentCreator.name}
            </p>
            <p className="text-sm text-ink">{topComment.content}</p>
          </div>
        </div>
      )}

      {isSinglePost && (
        <div className="mt-4 pt-4 border-t-2 border-ink flex flex-col gap-3">
          <form
            onSubmit={handleCommentSubmit}
            className="flex flex-col gap-2 mb-2"
          >
            {imagePreview && (
              <div className="relative w-fit">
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

            <div className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="input flex-1 px-3 py-2 text-sm"
              />

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="interactive-on-white px-3 py-2 font-space font-bold text-sm bg-white text-ink"
                aria-label="Add image"
              >
                <i className="fas fa-image" />
              </button>

              <button
                type="submit"
                disabled={!commentText.trim() && !commentImage}
                className="interactive-on-white px-4 py-2 font-space font-bold text-sm bg-yellow text-ink disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </form>

          {commentsLoading && (
            <p className="font-space text-sm text-gray-500">
              Loading comments...
            </p>
          )}
          {!commentsLoading && allComments?.length === 0 && (
            <p className="font-space text-sm text-gray-500">No comments yet.</p>
          )}
          {allComments?.map((comment) => (
            <div key={comment._id} className="flex items-start gap-2">
              <img
                src={comment.commentCreator.photo}
                alt={comment.commentCreator.name}
                className="h-8 w-8 border-2 border-ink object-cover shrink-0"
              />
              <div className="bg-surface-2 border-2 border-ink px-3 py-2 flex-1">
                <p className="font-space font-bold text-xs text-ink">
                  {comment.commentCreator.name}
                </p>
                <p className="text-sm text-ink">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
