export function normalizeVideoUrl(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return ''

  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`
  }

  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/)
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`
  }

  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/)
  if (shortsMatch) {
    return `https://www.youtube.com/embed/${shortsMatch[1]}`
  }

  if (trimmed.includes('youtube.com/embed/')) {
    return trimmed
  }

  return trimmed
}

export function isEmbeddableVideo(url: string): boolean {
  return (
    url.includes('youtube.com/embed') ||
    url.includes('player.vimeo.com/video')
  )
}
