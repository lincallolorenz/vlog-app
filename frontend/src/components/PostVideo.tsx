import { isEmbeddableVideo, normalizeVideoUrl } from '@utils/videoUrl'

interface PostVideoProps {
  url: string
  title: string
  className?: string
}

const PostVideo = ({ url, title, className = 'w-full h-80' }: PostVideoProps) => {
  const videoUrl = isEmbeddableVideo(url) ? url : normalizeVideoUrl(url)

  if (isEmbeddableVideo(videoUrl)) {
    return (
      <div className="rounded-lg overflow-hidden bg-black">
        <iframe
          src={videoUrl}
          title={title}
          className={`${className} border-0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className="rounded-lg overflow-hidden bg-black">
      <video src={url} controls className={className} preload="metadata">
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

export default PostVideo
