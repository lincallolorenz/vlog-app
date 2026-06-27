import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Post } from '@store/postStore'
import { useAuthStore } from '@store/authStore'
import { usePostStore } from '@store/postStore'
import PostVideo from '@components/PostVideo'
import binIcon from '@assets/bin.svg'

interface PostCardProps {
  post: Post
}

const PostCard = ({ post }: PostCardProps) => {
  const { user } = useAuthStore()
  const { deletePost } = usePostStore()
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return

    setError('')
    setDeleting(true)
    try {
      await deletePost(post.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete post')
      setDeleting(false)
    }
  }

  const isAuthor = user?.id === post.userId

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.userAvatar}
            alt={post.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-800">{post.username}</p>
            <p className="text-xs text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {isAuthor && (
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="opacity-90 hover:opacity-100 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            title="Delete post"
          >
            <img src={binIcon} alt="" className="w-5 h-5" />
          </button>
        )}
      </div>

      {error && (
        <div className="p-3 bg-red-100 text-red-700 rounded-lg mb-4 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Title and Description */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
      <p className="text-gray-600 text-sm mb-4">{post.description}</p>

      {/* Image */}
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-80 object-cover rounded-lg mb-4"
        />
      )}

      {/* Video Embed */}
      {post.videoUrl && (
        <div className="mb-4">
          <PostVideo url={post.videoUrl} title={post.title} />
        </div>
      )}

      {/* Content */}
      <p className="text-gray-700 mb-4 line-clamp-3">{post.content}</p>

      {/* Stats and Link */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex space-x-4 text-sm text-gray-600">
          <span>💬 {post.commentCount ?? post.comments.length} Comments</span>
        </div>
        <Link
          to={`/post/${post.id}`}
          className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          Read More →
        </Link>
      </div>
    </div>
  )
}

export default PostCard