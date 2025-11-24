import { motion } from 'framer-motion'
import { FaPlay, FaSpotify } from 'react-icons/fa'

const PlaySongButton = ({ isVisible }) => {
  if (!isVisible) return null

  const openSong = () => {
    // You can change this to your preferred link
    const songUrl = "https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC" // Cigarettes After Sex - Nothing's Gonna Hurt You Baby
    window.open(songUrl, '_blank')
  }

  return (
    <motion.button
      className="play-song-button"
      onClick={openSong}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 2.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <FaPlay className="play-icon" />
      <span>Play our song</span>
      <FaSpotify className="spotify-icon" />

      <style jsx>{`
        .play-song-button {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: clamp(10px, 2.5vw, 14px) clamp(20px, 5vw, 28px);
          background: linear-gradient(145deg, #1db954, #1ed760);
          color: white;
          border: none;
          border-radius: 25px;
          font-size: clamp(14px, 3.5vw, 16px);
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(29, 185, 84, 0.3);
          transition: all 0.3s ease;
          margin: 15px auto;
        }

        .play-song-button:hover {
          box-shadow: 0 8px 25px rgba(29, 185, 84, 0.5);
          transform: translateY(-1px);
        }

        .play-icon {
          font-size: clamp(14px, 3.5vw, 16px);
        }

        .spotify-icon {
          font-size: clamp(16px, 4vw, 18px);
          opacity: 0.8;
        }
      `}</style>
    </motion.button>
  )
}

export default PlaySongButton