import { useEffect } from 'react'
import { usePostStore } from '@store/postStore'
import PostCard from '@components/PostCard'

const Home = () => {
  const { posts, loading, fetchPosts } = usePostStore()

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return (
    <div className="py-6">
      <div className="mb-8">
        <p className="text-gray-600 text-lg">
          Welcome back! Here are the latest vlog posts from our community.
        </p>
      </div>

      {/* Posts Grid */}
      {loading ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No posts yet. Be the first to create one!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
