import React, { useEffect, useState, useRef } from 'react'
import API_URL from './api'

function Posts() {

    const [posts, setPosts] = useState([])
    const [likedPosts, setLikedPosts] = useState([])
    const [savedPosts, setSavedPosts] = useState([])
    const [showComments, setShowComments] = useState([])
    const [commentInputs, setCommentInputs] = useState({})
    const [replyInputs, setReplyInputs] = useState({})
    const [replyingTo, setReplyingTo] = useState(null)
    const [deleteTarget, setDeleteTarget] = useState(null)

    const longPressTimer = useRef(null)

    // Fetch Posts
    useEffect(() => {
        fetch(`${API_URL}/posts`)
            .then(response => response.json())
            .then(data => setPosts(data))
            .catch(err => console.log(err))

        return () => clearTimeout(longPressTimer.current)
    }, [])

    // Like and Unlike
    const handleLike = (id) => {
        if (likedPosts.includes(id)) {
            setLikedPosts(likedPosts.filter(postId => postId !== id))
        } else {
            setLikedPosts([...likedPosts, id])
        }
    }

    // Save and Unsave
    const handleSave = (id) => {
        if (savedPosts.includes(id)) {
            setSavedPosts(savedPosts.filter(postId => postId !== id))
        } else {
            setSavedPosts([...savedPosts, id])
        }
    }

    // Show and Hide Comments
    const handleComments = (id) => {
        if (showComments.includes(id)) {
            setShowComments(showComments.filter(postId => postId !== id))
        } else {
            setShowComments([...showComments, id])
        }
    }

    // Comment Input
    const handleCommentChange = (id, value) => {
        setCommentInputs(prev => ({
            ...prev,
            [id]: value
        }))
    }

    // Add New Comment
    const handleAddComment = (post) => {

        const newComment = commentInputs[post.id]?.trim()

        if (!newComment) return

        const updatedComments = [
            ...(post.comments || []),
            {
                user: "riya_rose",
                comment: newComment,
                replies: []
            }
        ]

        updateComments(post, updatedComments, () => {
            setCommentInputs(prev => ({
                ...prev,
                [post.id]: ""
            }))
        })
    }

    // Reply Input
    const handleReplyChange = (postId, index, value) => {
        setReplyInputs(prev => ({
            ...prev,
            [`${postId}-${index}`]: value
        }))
    }

    // Add Reply
    const handleAddReply = (post, index) => {

        const key = `${post.id}-${index}`
        const newReply = replyInputs[key]?.trim()

        if (!newReply) return

        const updatedComments = [...(post.comments || [])]

        updatedComments[index] = {
            ...updatedComments[index],
            replies: [
                ...(updatedComments[index].replies || []),
                {
                    user: "riya_rose",
                    reply: newReply
                }
            ]
        }

        updateComments(post, updatedComments, () => {
            setReplyInputs(prev => ({
                ...prev,
                [key]: ""
            }))

            setReplyingTo(null)
        })
    }

    // Update Comments in JSON Server
    const updateComments = (post, updatedComments, callback) => {

        fetch(`${API_URL}/posts/${post.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                comments: updatedComments
            })
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to update comments")
                }
                return response.json()
            })
            .then(updatedPost => {

                setPosts(prev =>
                    prev.map(p =>
                        p.id === post.id ? updatedPost : p
                    )
                )

                if (callback) callback()
            })
            .catch(err => console.log(err))
    }

    // Start Long Press
    const startLongPress = (postId, commentIndex, replyIndex = null) => {

        clearTimeout(longPressTimer.current)

        longPressTimer.current = setTimeout(() => {
            setDeleteTarget({
                postId,
                commentIndex,
                replyIndex
            })
        }, 600)
    }

    // Stop Long Press
    const stopLongPress = () => {
        clearTimeout(longPressTimer.current)
    }

    // Delete Comment
    const handleDeleteComment = (post, index) => {

        const updatedComments = [...post.comments]

        updatedComments.splice(index, 1)

        updateComments(post, updatedComments, () => {
            setDeleteTarget(null)
        })
    }

    // Delete Reply
    const handleDeleteReply = (post, commentIndex, replyIndex) => {

        const updatedComments = [...post.comments]

        const updatedReplies = [
            ...(updatedComments[commentIndex].replies || [])
        ]

        updatedReplies.splice(replyIndex, 1)

        updatedComments[commentIndex] = {
            ...updatedComments[commentIndex],
            replies: updatedReplies
        }

        updateComments(post, updatedComments, () => {
            setDeleteTarget(null)
        })
    }

    return (
        <div className="posts-container">

            {posts.length > 0 ? (

                posts.map((post) => (

                    <div className="post-card" key={post.id}>

                        {/* Post Header */}
                        <div className="post-header">

                            <img
                                className="post-profile-pic rounded-circle"
                                src={post.user.profile_pic}
                                alt="Profile"
                            />

                            <div className="post-user-details">
                                <h6>{post.user.username}</h6>
                                <small>Suggested for you</small>
                            </div>

                            <i className="bi bi-three-dots post-menu"></i>

                        </div>

                        {/* Post Image */}
                        <img
                            className="post-image"
                            src={post.image}
                            alt="post"
                        />

                        {/* Post Actions */}
                        <div className="post-actions">

                            <div className="post-left-actions">

                                {/* Like */}
                                <button onClick={() => handleLike(post.id)}>
                                    <i className={`bi ${likedPosts.includes(post.id)
                                            ? 'bi-heart-fill liked'
                                            : 'bi-heart'
                                        }`}></i>
                                </button>

                                {/* Comment */}
                                <button onClick={() => handleComments(post.id)}>
                                    <i className="bi bi-chat"></i>
                                </button>

                                {/* Share */}
                                <button>
                                    <i className="bi bi-send"></i>
                                </button>

                            </div>

                            {/* Save */}
                            <button onClick={() => handleSave(post.id)}>
                                <i className={`bi ${savedPosts.includes(post.id)
                                        ? 'bi-bookmark-fill'
                                        : 'bi-bookmark'
                                    }`}></i>
                            </button>

                        </div>

                        {/* Likes */}
                        <div className="post-likes">
                            {post.likes + (
                                likedPosts.includes(post.id) ? 1 : 0
                            )} likes
                        </div>

                        {/* Caption */}
                        <p className="post-caption">
                            <b>{post.user.username}</b> {post.caption}
                        </p>

                        {/* Comments */}
                        <div className="post-comments">

                            {post.comments?.length > 0 && (

                                <p onClick={() => handleComments(post.id)}>
                                    {showComments.includes(post.id)
                                        ? "Hide comments"
                                        : `View all ${post.comments.length} comments`}
                                </p>

                            )}

                            {showComments.includes(post.id) && (

                                post.comments?.map((comment, index) => (

                                    <div key={index}>

                                        {/* Original Comment */}
                                        <div style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px"
                                        }}>

                                            <p
                                                style={{ marginBottom: "5px" }}
                                                onMouseDown={() =>
                                                    startLongPress(post.id, index)
                                                }
                                                onMouseUp={stopLongPress}
                                                onMouseLeave={stopLongPress}
                                                onTouchStart={() =>
                                                    startLongPress(post.id, index)
                                                }
                                                onTouchEnd={stopLongPress}
                                                onTouchMove={stopLongPress}
                                            >
                                                <b>{comment.user}</b> {comment.comment}
                                            </p>

                                            {/* Delete Comment Icon */}
                                            {deleteTarget?.postId === post.id &&
                                                deleteTarget?.commentIndex === index &&
                                                deleteTarget?.replyIndex === null && (

                                                    <button
                                                        onClick={() =>
                                                            handleDeleteComment(post, index)
                                                        }
                                                        style={{
                                                            border: "none",
                                                            background: "none",
                                                            color: "red",
                                                            cursor: "pointer"
                                                        }}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                )}

                                        </div>

                                        {/* Reply Button */}
                                        <button
                                            onClick={() =>
                                                setReplyingTo(
                                                    replyingTo === `${post.id}-${index}`
                                                        ? null
                                                        : `${post.id}-${index}`
                                                )
                                            }
                                        >
                                            Reply
                                        </button>

                                        {/* Reply Input */}
                                        {replyingTo === `${post.id}-${index}` && (

                                            <div className="add-comment">

                                                <input
                                                    type="text"
                                                    placeholder="Write a reply..."
                                                    value={replyInputs[`${post.id}-${index}`] || ""}
                                                    onChange={(e) =>
                                                        handleReplyChange(
                                                            post.id,
                                                            index,
                                                            e.target.value
                                                        )
                                                    }
                                                    onKeyDown={(e) => {
                                                        if (e.key === "Enter") {
                                                            handleAddReply(post, index)
                                                        }
                                                    }}
                                                />

                                                <button
                                                    onClick={() =>
                                                        handleAddReply(post, index)
                                                    }
                                                    disabled={!replyInputs[`${post.id}-${index}`]?.trim()}
                                                >
                                                    Post
                                                </button>

                                            </div>

                                        )}

                                        {/* Display Replies */}
                                        {comment.replies?.map((reply, replyIndex) => (

                                            <div
                                                key={replyIndex}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "10px",
                                                    marginLeft: "30px"
                                                }}
                                            >

                                                <p
                                                    style={{ marginBottom: "5px" }}
                                                    onMouseDown={() =>
                                                        startLongPress(post.id, index, replyIndex)
                                                    }
                                                    onMouseUp={stopLongPress}
                                                    onMouseLeave={stopLongPress}
                                                    onTouchStart={() =>
                                                        startLongPress(post.id, index, replyIndex)
                                                    }
                                                    onTouchEnd={stopLongPress}
                                                    onTouchMove={stopLongPress}
                                                >
                                                    <b>{reply.user}</b> {reply.reply}
                                                </p>

                                                {/* Delete Reply Icon */}
                                                {deleteTarget?.postId === post.id &&
                                                    deleteTarget?.commentIndex === index &&
                                                    deleteTarget?.replyIndex === replyIndex && (

                                                        <button
                                                            onClick={() =>
                                                                handleDeleteReply(post, index, replyIndex)
                                                            }
                                                            style={{
                                                                border: "none",
                                                                background: "none",
                                                                color: "red",
                                                                cursor: "pointer"
                                                            }}
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>

                                                    )}

                                            </div>

                                        ))}

                                    </div>

                                ))

                            )}

                        </div>

                        {/* Add Comment */}
                        <div className="add-comment">

                            <input
                                type="text"
                                placeholder="Add a comment..."
                                value={commentInputs[post.id] || ""}
                                onChange={(e) =>
                                    handleCommentChange(post.id, e.target.value)
                                }
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleAddComment(post)
                                    }
                                }}
                            />

                            <button
                                onClick={() => handleAddComment(post)}
                                disabled={!commentInputs[post.id]?.trim()}
                            >
                                Post
                            </button>

                        </div>

                    </div>

                ))

            ) : (

                <div>Loading Posts...</div>

            )}

        </div>
    )
}

export default Posts
