import { useState, useEffect } from 'react'
import { usePostStore } from '@store/postStore'
import { useAuthStore } from '@store/authStore'
import binIcon from '@assets/bin.svg'

interface Comment {
  id: number
  user_id?: number
  userId?: number
  username: string
  userAvatar: string
  content: string
  createdAt: string
  created_at?: string
  replies: Comment[]
}

interface CommentSectionProps {
  postId: number
}

const CommentSection = ({ postId }: CommentSectionProps) => {
  const { user } = useAuthStore()
  const { addComment, addReply, deleteComment } = usePostStore()
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [replyContent, setReplyContent] = useState('')
  const [expandedReplies, setExpandedReplies] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Mapper function to transform API response to frontend format
  const mapApiCommentToComment = (apiComment: any): Comment => {
    return {
      id: apiComment.id,
      userId: apiComment.user_id,
      username: apiComment.user?.username || '',
      userAvatar: apiComment.user?.avatar || '',
      content: apiComment.content,
      createdAt: apiComment.created_at,
      replies: apiComment.replies ? apiComment.replies.map(mapApiCommentToComment) : [],
    }
  }

  // Fetch comments when component mounts or postId changes
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/posts/${postId}/comments`,
          {
            headers: { Accept: 'application/json' },
          }
        )
        const data = await response.json()

        if (response.ok) {
          // Map the API response to frontend format
          const mappedComments = Array.isArray(data) ? data.map(mapApiCommentToComment) : []
          setComments(mappedComments)
        }
      } catch (err) {
        console.error('Failed to fetch comments:', err)
      }
    }

    fetchComments()
  }, [postId])

  const handleAddComment = async () => {
    if (!newComment.trim() || !user) return

    setLoading(true)
    setError(null)

    try {
      await addComment(postId, newComment)
      setNewComment('')

      // Refetch comments to show the new one immediately
      const response = await fetch(
        `http://127.0.0.1:8000/api/posts/${postId}/comments`,
        {
          headers: { Accept: 'application/json' },
        }
      )
      const data = await response.json()
      if (response.ok) {
        const mappedComments = Array.isArray(data) ? data.map(mapApiCommentToComment) : []
        setComments(mappedComments)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add comment')
    } finally {
      setLoading(false)
    }
  }

  const handleAddReply = async (commentId: number) => {
    if (!replyContent.trim() || !user) return

    setLoading(true)
    setError(null)

    try {
      await addReply(postId, commentId, replyContent)
      setReplyContent('')
      setReplyingTo(null)

      // Refetch comments to show the new reply immediately
      const response = await fetch(
        `http://127.0.0.1:8000/api/posts/${postId}/comments`,
        {
          headers: { Accept: 'application/json' },
        }
      )
      const data = await response.json()
      if (response.ok) {
        const mappedComments = Array.isArray(data) ? data.map(mapApiCommentToComment) : []
        setComments(mappedComments)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add reply')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteComment = async (commentId: number) => {
    if (!confirm('Are you sure you want to delete this comment?')) return

    setError(null)

    try {
      await deleteComment(postId, commentId)

      // Refetch comments to update list immediately
      const response = await fetch(
        `http://127.0.0.1:8000/api/posts/${postId}/comments`,
        {
          headers: { Accept: 'application/json' },
        }
      )
      const data = await response.json()
      if (response.ok) {
        const mappedComments = Array.isArray(data) ? data.map(mapApiCommentToComment) : []
        setComments(mappedComments)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete comment')
    }
  }

  const toggleReplies = (commentId: number) => {
    const newExpanded = new Set(expandedReplies)
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId)
    } else {
      newExpanded.add(commentId)
    }
    setExpandedReplies(newExpanded)
  }

  // Calculate total comment count (including replies)
  const totalCommentCount = comments.length + comments.reduce((sum, c) => sum + (c.replies?.length || 0), 0)

  // Normalize comment data (handle both created_at and createdAt)
  const normalizeComment = (comment: Comment): Comment => ({
    ...comment,
    createdAt: comment.createdAt || comment.created_at || new Date().toISOString(),
    userId: comment.userId || comment.user_id,
  })

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-6">
        Comments ({totalCommentCount})
      </h3>

      {/* Error message */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {/* Add Comment */}
      {user && (
        <div className="mb-8 card">
          <div className="flex space-x-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts..."
                className="textarea-field"
                disabled={loading}
              />
              <div className="mt-2 flex justify-end">
                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim() || loading}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No comments yet. Be the first!</p>
        ) : (
          comments.map((comment) => {
            const normalizedComment = normalizeComment(comment)
            return (
              <div key={normalizedComment.id} className="space-y-4">
                {/* Main Comment */}
                <div className="card">
                  <div className="flex space-x-4">
                    <img
                      src={normalizedComment.userAvatar}
                      alt={normalizedComment.username}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-800">
                            {normalizedComment.username}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(normalizedComment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        {user?.id === normalizedComment.userId && (
                          <button
                            onClick={() => handleDeleteComment(normalizedComment.id)}
                            className="text-red-500 hover:text-red-700"
                            title="Delete comment"
                          >
                            <img
                              src={binIcon}
                              alt="Delete"
                              className="w-5 h-5"
                            />
                          </button>
                        )}
                      </div>
                      <p className="text-gray-700 mt-2">{normalizedComment.content}</p>
                      <button
                        onClick={() =>
                          setReplyingTo(replyingTo === normalizedComment.id ? null : normalizedComment.id)
                        }
                        className="text-blue-600 hover:text-blue-800 text-sm mt-3 font-medium"
                      >
                        Reply
                      </button>
                    </div>
                  </div>

                  {/* Reply Form */}
                  {replyingTo === normalizedComment.id && user && (
                    <div className="mt-4 ml-14 p-4 bg-gray-50 rounded-lg">
                      <div className="flex space-x-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <textarea
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            placeholder="Write a reply..."
                            className="textarea-field text-sm"
                            disabled={loading}
                          />
                          <div className="mt-2 flex gap-2 justify-end">
                            <button
                              onClick={() => {
                                setReplyingTo(null)
                                setReplyContent('')
                              }}
                              disabled={loading}
                              className="btn-secondary text-sm disabled:opacity-50"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleAddReply(normalizedComment.id)}
                              disabled={!replyContent.trim() || loading}
                              className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {loading ? 'Replying...' : 'Reply'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Replies */}
                  {normalizedComment.replies && normalizedComment.replies.length > 0 && (
                    <div className="mt-4 ml-14 border-l-2 border-gray-200 pl-4">
                      <button
                        onClick={() => toggleReplies(normalizedComment.id)}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium mb-3"
                      >
                        {expandedReplies.has(normalizedComment.id) ? '▼' : '▶'}{' '}
                        {normalizedComment.replies.length}{' '}
                        {normalizedComment.replies.length === 1 ? 'reply' : 'replies'}
                      </button>

                      {expandedReplies.has(normalizedComment.id) && (
                        <div className="space-y-3">
                          {normalizedComment.replies.map((reply) => {
                            const normalizedReply = normalizeComment(reply)
                            return (
                              <div key={normalizedReply.id} className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center space-x-2">
                                    <img
                                      src={normalizedReply.userAvatar}
                                      alt={normalizedReply.username}
                                      className="w-8 h-8 rounded-full object-cover"
                                    />
                                    <div>
                                      <p className="font-semibold text-sm text-gray-800">
                                        {normalizedReply.username}
                                      </p>
                                      <p className="text-xs text-gray-500">
                                        {new Date(normalizedReply.createdAt).toLocaleDateString()}
                                      </p>
                                    </div>
                                  </div>
                                  {user?.id === normalizedReply.userId && (
                                    <button
                                      onClick={() => handleDeleteComment(normalizedReply.id)}
                                      className="text-red-500 hover:text-red-700"
                                      title="Delete reply"
                                    >
                                      <img
                                        src={binIcon}
                                        alt="Delete"
                                        className="w-4 h-4"
                                      />
                                    </button>
                                  )}
                                </div>
                                <p className="text-gray-700 text-sm">{normalizedReply.content}</p>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default CommentSection