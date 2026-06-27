import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usePostStore, Post } from '@store/postStore'
import CommentSection from '@components/CommentSection'
import PostVideo from '@components/PostVideo'

const PostDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getPostById, fetchPostById } = usePostStore()

  const [post, setPost] = useState<Post | undefined>(() =>
    id ? getPostById(parseInt(id)) : undefined
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    let isMounted = true
    setLoading(true)

    fetchPostById(parseInt(id)).then((fetchedPost) => {
      if (!isMounted) return
      if (fetchedPost) {
        setPost(fetchedPost)
      }
      setLoading(false)
    })

    return () => {
      isMounted = false
    }
  }, [id, fetchPostById])

  if (loading && !post) {
    return (
      <div className="py-6">
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">Loading post...</p>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="py-6">
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg mb-4">Post not found</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="py-6 max-w-3xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="text-blue-600 hover:text-blue-800 font-medium mb-6 flex items-center"
      >
        ← Back to Posts
      </button>

      {/* Main Card */}
      <div className="card">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-gray-200">
          <img
            src={post.userAvatar}
            alt={post.username}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-800">{post.username}</p>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()} at{' '}
              {new Date(post.createdAt).toLocaleTimeString()}
            </p>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>

        {/* Description */}
        {post.description && (
          <p className="text-lg text-gray-600 mb-6">{post.description}</p>
        )}

        {/* Featured Image */}
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-auto rounded-lg mb-6"
          />
        )}

        {/* Video */}
        {post.videoUrl && (
          <div className="mb-6">
            <PostVideo url={post.videoUrl} title={post.title} className="w-full h-96" />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-sm max-w-none mb-8">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
        </div>

        {/* Stats */}
        <div className="flex items-center space-x-6 py-6 border-t border-b border-gray-200">
          <span className="text-gray-600">
            💬 {post.commentCount ?? post.comments.length} {post.commentCount === 1 || post.comments.length === 1 ? 'Comment' : 'Comments'}
          </span>
          <span className="text-gray-600">
            👁️ {Math.floor(Math.random() * 1000)} Views
          </span>
        </div>
      </div>

      {/* Comments Section */}
      <div className="mt-8">
        <CommentSection postId={post.id} />
      </div>
    </div>
  )
}

export default PostDetail