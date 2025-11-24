import { motion } from 'framer-motion'
import { FaHeart, FaStar } from 'react-icons/fa'

const Confetti = ({ isActive }) => {
  if (!isActive) return null

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    icon: i % 2 === 0 ? FaHeart : FaStar,
    delay: Math.random() * 2,
    x: Math.random() * 100,
    duration: 3 + Math.random() * 2
  }))

  return (
    <div className="confetti-container">
      {particles.map(({ id, icon: Icon, delay, x, duration }) => (
        <motion.div
          key={id}
          className="confetti-particle"
          initial={{ 
            opacity: 0, 
            y: -50, 
            x: `${x}vw`,
            rotate: 0,
            scale: 0
          }}
          animate={{ 
            opacity: [0, 1, 1, 0], 
            y: '100vh',
            rotate: 360,
            scale: [0, 1, 1, 0]
          }}
          transition={{ 
            duration,
            delay,
            ease: "easeOut"
          }}
        >
          <Icon />
        </motion.div>
      ))}

      <style jsx>{`
        .confetti-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 1000;
          overflow: hidden;
        }

        .confetti-particle {
          position: absolute;
          font-size: clamp(16px, 4vw, 24px);
          color: #ff6b9d;
        }

        .confetti-particle:nth-child(even) {
          color: #ffd700;
        }

        .confetti-particle:nth-child(3n) {
          color: #ff69b4;
        }
      `}</style>
    </div>
  )
}

export default Confetti