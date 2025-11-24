import { motion, AnimatePresence } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'

const SecretMessage = ({ isVisible, onClose }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="secret-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="secret-message"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="heart-container">
              <FaHeart className="secret-heart" />
            </div>
            <h3>Secret Message</h3>
            <p>
              "When we dance in my living room...<br />
              When we're laughing in the microphone & singing...<br />
              <em>Nothing's gonna take you from my side.</em>"
            </p>
            <button onClick={onClose}>Close</button>

            <style jsx>{`
              .secret-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                backdrop-filter: blur(5px);
              }

              .secret-message {
                background: linear-gradient(145deg, rgba(255, 107, 157, 0.15), rgba(255, 23, 68, 0.15));
                border: 2px solid rgba(255, 107, 157, 0.3);
                border-radius: 20px;
                padding: clamp(30px, 8vw, 40px);
                max-width: min(90vw, 400px);
                text-align: center;
                backdrop-filter: blur(20px);
                box-shadow: 0 20px 60px rgba(255, 107, 157, 0.2);
              }

              .heart-container {
                margin-bottom: 20px;
              }

              .secret-heart {
                font-size: clamp(40px, 10vw, 60px);
                color: #ff6b9d;
                animation: heartbeat 1.5s infinite;
              }

              .secret-message h3 {
                font-size: clamp(20px, 5vw, 24px);
                color: #fff;
                margin-bottom: 20px;
                font-weight: 400;
              }

              .secret-message p {
                font-size: clamp(16px, 4vw, 18px);
                color: rgba(255, 255, 255, 0.9);
                line-height: 1.6;
                margin-bottom: 25px;
              }

              .secret-message em {
                color: #ff6b9d;
                font-style: italic;
              }

              .secret-message button {
                padding: 12px 24px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.3);
                border-radius: 25px;
                color: #fff;
                font-size: clamp(14px, 3.5vw, 16px);
                cursor: pointer;
                transition: all 0.3s ease;
              }

              .secret-message button:hover {
                background: rgba(255, 255, 255, 0.2);
                transform: translateY(-1px);
              }

              @keyframes heartbeat {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
              }
            `}</style>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SecretMessage