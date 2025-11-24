import { motion } from 'framer-motion'
import { FaMusic } from 'react-icons/fa'

const SongLyrics = ({ isVisible }) => {
  if (!isVisible) return null

  return (
    <motion.div
      className="song-lyrics"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, delay: 0.8 }}
    >
      <FaMusic className="music-icon" />
      <div className="lyrics-text">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.2 }}
        >
          "Nothing's gonna hurt you baby"
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2 }}
        >
          "As long as you're with me you'll be just fine"
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2.8 }}
        >
          "Nothing's gonna take you from my side"
        </motion.p>
      </div>

      <style jsx>{`
        .song-lyrics {
          max-width: min(90vw, 400px);
          margin: 20px auto;
          padding: clamp(15px, 4vw, 25px);
          background: rgba(255, 182, 193, 0.08);
          border: 1px solid rgba(255, 182, 193, 0.2);
          border-radius: 15px;
          text-align: center;
          backdrop-filter: blur(15px);
        }

        .music-icon {
          font-size: clamp(20px, 5vw, 24px);
          color: #ff6b9d;
          margin-bottom: 15px;
          animation: float 3s ease-in-out infinite;
        }

        .lyrics-text p {
          font-size: clamp(14px, 3.5vw, 16px);
          color: rgba(255, 255, 255, 0.9);
          font-style: italic;
          line-height: 1.6;
          margin: 8px 0;
          font-weight: 300;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </motion.div>
  )
}

export default SongLyrics