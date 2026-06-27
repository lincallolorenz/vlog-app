import { Post, Comment } from '@store/postStore'

interface ApiUser {
  id: number
  username: string
  avatar: string
}

interface ApiComment {
  id: number
  post_id: number
  user_id: number
  parent_comment_id: number | null
  content: string
  created_at: string
  updated_at: string
  user?: ApiUser
  replies?: ApiComment[]
}

interface ApiPost {
  id: number
  user_id: number
  title: string
  description: string | null
  content: string
  image: string | null
  video_url: string | null
  created_at: string
  updated_at: string
  user?: ApiUser
  comments_count?: number
  comments?: ApiComment[]
}

export function mapApiCommentToComment(apiComment: ApiComment): Comment {
  return {
    id: apiComment.id,
    userId: apiComment.user_id,
    username: apiComment.user?.username ?? 'unknown',
    userAvatar: apiComment.user?.avatar ?? '',
    content: apiComment.content,
    createdAt: apiComment.created_at,
    replies: (apiComment.replies ?? []).map(mapApiCommentToComment),
  }
}

export function mapApiPostToPost(apiPost: ApiPost): Post {
  const comments = (apiPost.comments ?? []).map(mapApiCommentToComment)

  return {
    id: apiPost.id,
    userId: apiPost.user_id,
    username: apiPost.user?.username ?? 'unknown',
    userAvatar: apiPost.user?.avatar ?? '',
    title: apiPost.title,
    description: apiPost.description ?? '',
    content: apiPost.content,
    image: apiPost.image ?? undefined,
    videoUrl: apiPost.video_url ?? undefined,
    createdAt: apiPost.created_at,
    updatedAt: apiPost.updated_at,
    commentCount: apiPost.comments_count ?? comments.length,
    comments,
  }
}