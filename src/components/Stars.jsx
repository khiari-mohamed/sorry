import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'

const Stars = () => {
  const stars = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 2
  }))

  return (
    <div className="stars-container">
      {stars.map(({ id, x, y, delay, duration }) => (
        <motion.div
          key={id}
          className="star"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={{ 
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{ 
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FaStar />
        </motion.div>
      ))}

      <style jsx>{`
        .stars-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: -2;
        }

        .star {
          position: absolute;
          color: rgba(255, 255, 255, 0.6);
          font-size: clamp(8px, 2vw, 12px);
        }
      `}</style>
    </div>
  )
}

export default Stars