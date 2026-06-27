import { useState, useRef, useEffect } from 'react'
import { useAuthStore } from '@store/authStore'
import NavIcon from '@components/NavIcon'
import PostCard from '@components/PostCard'
import pencilIcon from '@assets/pencil.svg'
import { useNavigate } from 'react-router-dom'

interface UserPost {
  id: number
  userId: number
  username: string
  userAvatar: string
  title: string
  description: string
  content: string
  image?: string
  videoUrl?: string
  createdAt: string
  updatedAt: string
  commentCount: number
  comments: any[]
}

const Profile = () => {
  const { user, updateProfile, loading } = useAuthStore()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  })
  
  // Track the actual uploaded file object and a preview URL string
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>(user?.avatar || '')
  
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Posts state
  const [userPosts, setUserPosts] = useState<UserPost[]>([])
  const [postsLoading, setPostsLoading] = useState(false)
  const [postsError, setPostsError] = useState('')

  // Fetch user's posts on component mount
  useEffect(() => {
    if (user?.id) {
      fetchUserPosts()
    }
  }, [user?.id])

  const fetchUserPosts = async () => {
    if (!user?.id) return

    setPostsLoading(true)
    setPostsError('')

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/users/${user.id}/posts`,
        {
          headers: { Accept: 'application/json' },
        }
      )
      const data = await response.json()

      if (response.ok) {
        // Map API response to PostCard format
        const posts = (Array.isArray(data) ? data : data.data || []).map((post: any) => ({
          id: post.id,
          userId: post.user_id,
          username: post.user?.username || user.username,
          userAvatar: post.user?.avatar || user.avatar,
          title: post.title,
          description: post.description,
          content: post.content,
          image: post.image,
          videoUrl: post.video_url,
          createdAt: post.created_at,
          updatedAt: post.updated_at,
          commentCount: post.comments_count || 0,
          comments: [],
        }))
        setUserPosts(posts)
      } else {
        setPostsError('Failed to load posts')
      }
    } catch (err) {
      console.error('Failed to fetch user posts:', err)
      setPostsError('Error loading posts')
    } finally {
      setPostsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Handle local image selection from file system explorer
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      // Create a temporary link pointer for local live image rendering preview
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(objectUrl)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.name.trim()) {
      setError('Name is required')
      return
    }

    try {
      setSaving(true)
      await updateProfile({
        name: formData.name,
        bio: formData.bio,
        avatarFile: selectedFile,
      })
      setSuccess('Profile updated successfully!')
      setIsEditing(false)
      setSelectedFile(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (!user) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-600">User not found</p>
      </div>
    )
  }

  return (
    <div className="py-6 max-w-2xl mx-auto">
      {/* Profile Card */}
      <div className="card">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Profile</h2>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-secondary flex items-center gap-2"
            >
              <NavIcon src={pencilIcon} className="w-4 h-4" />
              Edit Profile
            </button>
          )}
        </div>

        {/* Messages */}
        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6 text-sm font-medium">
            {error}
          </div>
        )}
        {success && (
          <div className="p-4 bg-green-100 text-green-700 rounded-lg mb-6 text-sm font-medium">
            {success}
          </div>
        )}

        {!isEditing ? (
          // View Mode
          <div className="space-y-6">
            {/* Avatar View */}
            <div className="flex justify-center">
              <img
                src={user.avatar || 'https://via.placeholder.com/150'}
                alt={user.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
              />
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="text-sm font-medium text-gray-600">Full Name</label>
                <p className="text-lg font-semibold text-gray-800">{user.name}</p>
              </div>

              {/* Username */}
              <div>
                <label className="text-sm font-medium text-gray-600">Username</label>
                <p className="text-lg font-semibold text-gray-800">@{user.username}</p>
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <p className="text-lg font-semibold text-gray-800">{user.email}</p>
              </div>

              {/* Member Since */}
              <div>
                <label className="text-sm font-medium text-gray-600">Member Since</label>
                <p className="text-lg font-semibold text-gray-800">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="text-sm font-medium text-gray-600">Bio</label>
              <p className="text-gray-700 mt-2">
                {user.bio || 'No bio added yet'}
              </p>
            </div>
          </div>
        ) : (
          // Edit Mode
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Native File Upload Input Container */}
            <div className="flex flex-col items-center space-y-4">
              <label className="block text-sm font-medium text-gray-700 w-full text-left">
                Profile Picture
              </label>
              
              {/* Image Live Preview */}
              <div className="relative group">
                <img
                  src={previewUrl || 'https://via.placeholder.com/150'}
                  alt="Avatar preview"
                  className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
                />
              </div>

              {/* Hidden file input controlled by trigger action button */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-md border border-gray-300 transition-colors"
              >
                📁 Choose File From Computer
              </button>
              
              {selectedFile && (
                <p className="text-xs text-gray-500">Selected: {selectedFile.name}</p>
              )}
            </div>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="input-field"
                required
              />
            </div>

            {/* Bio */}
            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                className="textarea-field min-h-[100px]"
                rows={4}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={saving || loading}
                className="flex-1 btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false)
                  setFormData({
                    name: user.name,
                    bio: user.bio,
                    avatar: user.avatar,
                  })
                  setPreviewUrl(user.avatar)
                  setSelectedFile(null)
                }}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Stats Card */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-2xl font-bold text-blue-600">{userPosts.length}</p>
          <p className="text-gray-600 text-sm">Posts</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-green-600">0</p>
          <p className="text-gray-600 text-sm">Followers</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-purple-600">0</p>
          <p className="text-gray-600 text-sm">Likes</p>
        </div>
      </div>

      {/* User Posts Section */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">My Posts</h3>

        {postsError && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 mb-6">
            {postsError}
          </div>
        )}

        {postsLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading posts...</p>
          </div>
        ) : userPosts.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No posts yet</p>
            <button
              onClick={() => navigate('/create-post')}
              className="btn-primary"
            >
              Create Your First Post
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {userPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile