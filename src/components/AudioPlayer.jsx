import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaPlay, FaPause, FaVolumeUp } from 'react-icons/fa'

const AudioPlayer = ({ isVisible, autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.3)
  const audioRef = useRef(null)

  useEffect(() => {
    if (isVisible && audioRef.current) {
      audioRef.current.currentTime = 58 // Start at 0:58
      audioRef.current.play()
      setIsPlaying(true)
    }
  }, [isVisible])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  if (!isVisible) return null

  return (
    <motion.div
      className="audio-player"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <audio
        ref={audioRef}
        src="/Nothing's Gonna Hurt You Baby - Cigarettes After Sex.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      
      <button className="play-button" onClick={togglePlay}>
        {isPlaying ? <FaPause /> : <FaPlay />}
        <span>{isPlaying ? 'Pause' : 'Play'} our song</span>
      </button>

      <div className="volume-control">
        <FaVolumeUp />
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-slider"
        />
      </div>

      <style jsx>{`
        .audio-player {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
          padding: clamp(20px, 5vw, 25px);
          background: rgba(255, 182, 193, 0.12);
          border: 1px solid rgba(255, 182, 193, 0.25);
          border-radius: 20px;
          backdrop-filter: blur(15px);
          margin: 20px auto;
          max-width: min(90vw, 320px);
          box-shadow: 0 10px 30px rgba(255, 182, 193, 0.2), 0 5px 15px rgba(0, 0, 0, 0.3);
          position: relative;
          overflow: hidden;
        }

        .audio-player::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        }

        .play-button {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: clamp(12px, 3vw, 15px) clamp(20px, 5vw, 25px);
          background: linear-gradient(145deg, #ff6b9d, #ff1744, #e91e63);
          background-size: 200% 200%;
          animation: buttonGradient 4s ease infinite;
          color: white;
          border: none;
          border-radius: 30px;
          font-size: clamp(14px, 3.5vw, 16px);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(255, 107, 157, 0.3);
        }

        @keyframes buttonGradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .play-button:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 8px 25px rgba(255, 107, 157, 0.5);
        }

        .volume-control {
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.8);
        }

        .volume-slider {
          width: 80px;
          height: 4px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 2px;
          outline: none;
          cursor: pointer;
        }

        .volume-slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #ff6b9d;
          border-radius: 50%;
          cursor: pointer;
        }
      `}</style>
    </motion.div>
  )
}

export default AudioPlayer