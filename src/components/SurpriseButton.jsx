import { motion } from 'framer-motion'
import { FaGift } from 'react-icons/fa'

const SurpriseButton = ({ onClick, isVisible }) => {
  if (!isVisible) return null

  return (
    <motion.button
      className="surprise-button"
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <FaGift className="gift-icon" />
      <span>Click bech n9olk 7aja</span>

      <style jsx>{`
        .surprise-button {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: clamp(14px, 3.5vw, 18px) clamp(28px, 7vw, 36px);
          background: linear-gradient(145deg, #ff6b9d, #ff1744, #e91e63);
          background-size: 200% 200%;
          animation: gradientMove 3s ease infinite;
          color: white;
          border: none;
          border-radius: 50px;
          font-size: clamp(16px, 4vw, 18px);
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(255, 107, 157, 0.5), 0 5px 15px rgba(255, 23, 68, 0.3);
          transition: all 0.4s ease;
          margin: 20px auto;
          position: relative;
          overflow: hidden;
        }

        @keyframes gradientMove {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .surprise-button:hover {
          box-shadow: 0 15px 40px rgba(255, 107, 157, 0.7), 0 8px 20px rgba(255, 23, 68, 0.4);
          transform: translateY(-3px) scale(1.02);
        }

        .surprise-button:before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s;
        }

        .surprise-button:hover:before {
          left: 100%;
        }

        .gift-icon {
          font-size: clamp(18px, 4.5vw, 22px);
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @media (max-width: 480px) {
          .surprise-button {
            margin: 15px auto;
            padding: 14px 28px;
          }
        }
      `}</style>
    </motion.button>
  )
}

export default SurpriseButton