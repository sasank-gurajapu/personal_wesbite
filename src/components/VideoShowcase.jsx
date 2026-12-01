import { useRef, useState } from 'react'
import { VIDEOS, VIDEO_PLAYLIST_URL } from '../videoData.js'

const thumbUrl = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  )
}

export default function VideoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  // The iframe is only mounted after a play click (thumbnail "facade" until then),
  // so the page doesn't pull YouTube's player JS on every visit.
  const [playing, setPlaying] = useState(false)
  const trackRef = useRef(null)
  const playerRef = useRef(null)

  if (VIDEOS.length === 0) return null
  const active = VIDEOS[activeIndex]

  const selectVideo = (i) => {
    setActiveIndex(i)
    setPlaying(true)
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const scrollTrack = (dir) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="video-showcase">
      <div className="video-player" ref={playerRef}>
        {playing ? (
          <iframe
            key={active.id}
            src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
            title={active.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-facade"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${active.title}`}
          >
            {/* hqdefault always exists (maxres doesn't for older uploads); its letterbox bars are cropped by object-fit */}
            <img src={thumbUrl(active.id)} alt="" />
            <span className="video-play-badge video-play-badge-lg">
              <PlayIcon />
            </span>
          </button>
        )}
      </div>
      <div className="video-now-playing">
        <p className="video-now-title">{active.title}</p>
        <a href={VIDEO_PLAYLIST_URL} target="_blank" rel="noopener noreferrer" className="video-playlist-link">
          Full playlist on YouTube ↗
        </a>
      </div>

      <div className="video-carousel">
        <button type="button" className="video-carousel-arrow is-prev" onClick={() => scrollTrack(-1)} aria-label="Scroll videos left">
          ‹
        </button>
        <ul className="video-track" ref={trackRef}>
          {VIDEOS.map((video, i) => (
            <li key={video.id}>
              <button
                type="button"
                className={`video-card${i === activeIndex ? ' is-active' : ''}`}
                onClick={() => selectVideo(i)}
                aria-current={i === activeIndex ? 'true' : undefined}
              >
                <span className="video-card-thumb">
                  <img src={thumbUrl(video.id)} alt="" loading="lazy" decoding="async" />
                  <span className="video-play-badge">
                    <PlayIcon />
                  </span>
                </span>
                <span className="video-card-title">{video.title}</span>
                <span className="video-card-year">{video.year}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="video-carousel-arrow is-next" onClick={() => scrollTrack(1)} aria-label="Scroll videos right">
          ›
        </button>
      </div>
    </div>
  )
}
