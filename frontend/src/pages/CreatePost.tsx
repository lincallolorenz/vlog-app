import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePostStore } from '@store/postStore'
import PostVideo from '@components/PostVideo'
import { normalizeVideoUrl } from '@utils/videoUrl'

const MAX_VIDEO_SIZE_MB = 64
const MAX_VIDEO_SIZE_BYTES = MAX_VIDEO_SIZE_MB * 1024 * 1024

const CreatePost = () => {
  const navigate = useNavigate()
  const { createPost } = usePostStore()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    imageUrl: '',
    videoUrl: '',
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoPreview, setVideoPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const imageInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (name === 'imageUrl') {
      setImageFile(null)
      setImagePreview(value)
    }
    if (name === 'videoUrl') {
      setVideoFile(null)
      if (videoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(videoPreview)
      }
      setVideoPreview('')
    }
  }

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImageFile(file)
    setFormData((prev) => ({ ...prev, imageUrl: '' }))
    setImagePreview(URL.createObjectURL(file))
  }

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (videoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(videoPreview)
    }

    setVideoFile(file)
    setFormData((prev) => ({ ...prev, videoUrl: '' }))
    setVideoPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required')
      return
    }

    if (videoFile && videoFile.size > MAX_VIDEO_SIZE_BYTES) {
      setError(`Video must be ${MAX_VIDEO_SIZE_MB} MB or smaller, or paste a YouTube link instead.`)
      return
    }

    try {
      setLoading(true)
      await createPost({
        title: formData.title,
        description: formData.description,
        content: formData.content,
        imageFile,
        imageUrl: formData.imageUrl,
        videoFile,
        videoUrl: formData.videoUrl,
      })
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post')
      setLoading(false)
    }
  }

  const normalizedVideoUrl = formData.videoUrl
    ? normalizeVideoUrl(formData.videoUrl)
    : ''

  return (
    <div className="py-6 max-w-2xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create a New Post</h2>

        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Post Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Give your post an engaging title"
              className="input-field"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of your post"
              className="input-field"
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Content *
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your full post content here..."
              className="textarea-field"
              required
              rows={8}
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image
            </label>
            <input
              type="file"
              ref={imageInputRef}
              onChange={handleImageFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-md border border-gray-300 transition-colors"
            >
              Choose Image From Computer
            </button>
            {imageFile && (
              <p className="text-xs text-gray-500 mt-2">Selected: {imageFile.name}</p>
            )}
            {(imagePreview || formData.imageUrl) && (
              <div className="mt-3">
                <img
                  src={imagePreview || formData.imageUrl}
                  alt="Preview"
                  className="max-w-full h-auto max-h-64 rounded-lg object-cover"
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              </div>
            )}
            <p className="text-xs text-gray-500 mt-3 mb-2">Or paste an image URL:</p>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="input-field"
              disabled={!!imageFile}
            />
          </div>

          {/* Video */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Video
            </label>
            <input
              type="file"
              ref={videoInputRef}
              onChange={handleVideoFileChange}
              accept="video/mp4,video/webm,video/quicktime,video/x-msvideo"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-md border border-gray-300 transition-colors"
            >
              Choose Video From Computer
            </button>
            {videoFile && (
              <p className="text-xs text-gray-500 mt-2">
                Selected: {videoFile.name} ({(videoFile.size / (1024 * 1024)).toFixed(1)} MB)
              </p>
            )}
            <p className="text-xs text-gray-500 mt-2">
              Max upload size: {MAX_VIDEO_SIZE_MB} MB. For larger videos, paste a YouTube link below.
            </p>
            {videoPreview && (
              <div className="mt-3">
                <video src={videoPreview} controls className="w-full max-h-64 rounded-lg" />
              </div>
            )}
            {!videoFile && normalizedVideoUrl && (
              <div className="mt-3">
                <PostVideo url={normalizedVideoUrl} title="Video preview" className="w-full h-64" />
              </div>
            )}
            <p className="text-xs text-gray-500 mt-3 mb-2">
              Or paste a YouTube link (regular watch links work too):
            </p>
            <input
              type="url"
              id="videoUrl"
              name="videoUrl"
              value={formData.videoUrl}
              onChange={handleChange}
              placeholder="https://www.youtube.com/watch?v=VIDEO_ID"
              className="input-field"
              disabled={!!videoFile}
            />
          </div>

          <div className="flex gap-4 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'Publishing...' : 'Publish Post'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePost
