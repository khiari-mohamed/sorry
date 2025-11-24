import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'

const MessageBox = ({ isVisible, message, isApology = false }) => {
  if (!isVisible) return null

  return (
    <motion.div
      className={`message-box ${isApology ? 'apology' : 'surprise'}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="heart-icon">
        <FaHeart />
      </div>
      <p className="message-text">{message}</p>

      <style jsx>{`
        .message-box {
          max-width: min(90vw, 500px);
          margin: 20px auto;
          padding: clamp(25px, 6vw, 35px);
          border-radius: 25px;
          text-align: center;
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.4), 0 5px 15px rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .message-box::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transition: left 0.8s;
        }

        .message-box:hover::before {
          left: 100%;
        }

        .message-box.apology {
          background: rgba(255, 182, 193, 0.1);
          border-color: rgba(255, 182, 193, 0.3);
        }

        .message-box.surprise {
          background: rgba(255, 215, 0, 0.1);
          border-color: rgba(255, 215, 0, 0.3);
        }

        .heart-icon {
          font-size: clamp(24px, 6vw, 32px);
          color: #ff6b9d;
          margin-bottom: 15px;
          animation: heartbeat 2s infinite;
        }

        .message-text {
          font-size: clamp(16px, 4vw, 20px);
          line-height: 1.7;
          color: #fff;
          font-weight: 300;
          letter-spacing: 0.8px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 1;
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        @media (max-width: 480px) {
          .message-box {
            margin: 15px;
            padding: 20px 15px;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default MessageBox