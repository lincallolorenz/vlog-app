import { create } from 'zustand'
import { mapApiPostToPost } from '@utils/postMapper'
import { normalizeVideoUrl } from '@utils/videoUrl'

const API_BASE_URL = 'http://127.0.0.1:8000/api'

const getAuthToken = () => localStorage.getItem('authToken')

// Mapper to transform API comment response to frontend Comment format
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

export interface Comment {
  id: number
  userId: number
  username: string
  userAvatar: string
  content: string
  createdAt: string
  replies: Comment[]
}

export interface Post {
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
  comments: Comment[]
}

export interface CreatePostData {
  title: string
  description: string
  content: string
  imageFile?: File | null
  imageUrl?: string
  videoFile?: File | null
  videoUrl?: string
}

interface PostStore {
  posts: Post[]
  loading: boolean
  fetchPosts: () => Promise<void>
  fetchPostById: (id: number) => Promise<Post | undefined>
  createPost: (data: CreatePostData) => Promise<Post>
  deletePost: (id: number) => Promise<void>
  getPostById: (id: number) => Post | undefined
  addComment: (postId: number, content: string) => Promise<void>
  addReply: (postId: number, commentId: number, content: string) => Promise<void>
  deleteComment: (postId: number, commentId: number) => Promise<void>
  setPosts: (posts: Post[]) => void
}

export const usePostStore = create<PostStore>((set, get) => ({
  posts: [],
  loading: false,

  fetchPosts: async () => {
    set({ loading: true })
    try {
      const response = await fetch(`${API_BASE_URL}/posts`, {
        headers: { Accept: 'application/json' },
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch posts')
      }

      const posts = (data.data ?? data).map(mapApiPostToPost)
      set({ posts, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  // Fetches a single post WITH its full comment data from /api/posts/{id}.
  // fetchPosts() only loads a comment count, not the comments themselves,
  // so post detail pages need this to actually show comments.
  fetchPostById: async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
        headers: { Accept: 'application/json' },
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch post')
      }

      const post = mapApiPostToPost(data)

      set((state) => {
        const exists = state.posts.some((p) => p.id === post.id)
        return {
          posts: exists
            ? state.posts.map((p) => (p.id === post.id ? post : p))
            : [...state.posts, post],
        }
      })

      return post
    } catch {
      return undefined
    }
  },

  createPost: async (postData) => {
    const token = getAuthToken()
    if (!token) {
      throw new Error('Not authenticated')
    }

    const formData = new FormData()
    formData.append('title', postData.title)
    formData.append('description', postData.description)
    formData.append('content', postData.content)

    if (postData.imageFile) {
      formData.append('image', postData.imageFile)
    } else if (postData.imageUrl?.trim()) {
      formData.append('image_url', postData.imageUrl.trim())
    }

    if (postData.videoFile) {
      formData.append('video', postData.videoFile)
    } else if (postData.videoUrl?.trim()) {
      formData.append('video_url', normalizeVideoUrl(postData.videoUrl))
    }

    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    })

    let data: { message?: string; errors?: Record<string, string[]>; post?: any } = {}
    const responseText = await response.text()

    try {
      data = responseText ? JSON.parse(responseText) : {}
    } catch {
      if (response.status === 413) {
        throw new Error(
          'Upload is too large. Use a smaller video (under 64 MB), paste a YouTube link instead, or restart the backend with start-server.ps1.'
        )
      }

      throw new Error('Failed to create post. Make sure the backend server is running.')
    }

    if (!response.ok) {
      const firstError = data.errors ? Object.values(data.errors)[0] as string[] : null
      const message = firstError?.[0] || data.message || 'Failed to create post'

      if (message.toLowerCase().includes('video failed to upload')) {
        throw new Error(
          'Video upload failed. Your file may exceed PHP upload limits. Restart the backend with backend/start-server.ps1, use a smaller video, or paste a YouTube link instead.'
        )
      }

      throw new Error(message)
    }

    const post = mapApiPostToPost(data.post)
    set((state) => ({ posts: [post, ...state.posts] }))
    return post
  },

  setPosts: (posts) => set({ posts }),

  deletePost: async (id) => {
    const token = getAuthToken()
    if (!token) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      let message = 'Failed to delete post'
      try {
        const data = await response.json()
        message = data.message || message
      } catch {
        // response had no JSON body; keep default message
      }
      throw new Error(message)
    }

    set((state) => ({
      posts: state.posts.filter((post) => post.id !== id),
    }))
  },

  getPostById: (id) => {
    return get().posts.find((post) => post.id === id)
  },

  // ADD COMMENT - Makes API call to backend
  addComment: async (postId: number, content: string) => {
    const token = getAuthToken()
    if (!token) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to add comment')
    }

    // Map the API response to frontend format and update local state
    const mappedComment = mapApiCommentToComment(data.comment)
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, mappedComment],
              commentCount: post.commentCount + 1,
            }
          : post
      ),
    }))
  },

  // ADD REPLY - Makes API call to backend
  addReply: async (postId: number, commentId: number, content: string) => {
    const token = getAuthToken()
    if (!token) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments/${commentId}/reply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to add reply')
    }

    // Map the API response to frontend format and update local state
    const mappedReply = mapApiCommentToComment(data.comment)
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId
                  ? { ...comment, replies: [...comment.replies, mappedReply] }
                  : comment
              ),
              commentCount: post.commentCount + 1,
            }
          : post
      ),
    }))
  },

  // DELETE COMMENT - Makes API call to backend
  deleteComment: async (postId: number, commentId: number) => {
    const token = getAuthToken()
    if (!token) {
      throw new Error('Not authenticated')
    }

    const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      let message = 'Failed to delete comment'
      try {
        const data = await response.json()
        message = data.message || message
      } catch {
        // response had no JSON body; keep default message
      }
      throw new Error(message)
    }

    // Update local state
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.filter((comment) => comment.id !== commentId),
              commentCount: Math.max(0, post.commentCount - 1),
            }
          : post
      ),
    }))
  },
}))