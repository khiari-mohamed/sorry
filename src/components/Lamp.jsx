import { motion } from 'framer-motion'
import { FaLightbulb } from 'react-icons/fa'
import { useState, useRef } from 'react'

const Lamp = ({ isOn, onToggle, onTripleClick }) => {
  const [clickCount, setClickCount] = useState(0)
  const clickTimer = useRef(null)

  const handleClick = () => {
    setClickCount(prev => prev + 1)
    
    if (clickTimer.current) {
      clearTimeout(clickTimer.current)
    }
    
    clickTimer.current = setTimeout(() => {
      if (clickCount + 1 === 3) {
        onTripleClick()
      } else {
        onToggle()
      }
      setClickCount(0)
    }, 300)
  }
  return (
    <div className="lamp-container">
      {/* Hanging cord */}
      <motion.div 
        className="cord"
        animate={{ rotate: isOn ? [0, 2, -2, 0] : 0 }}
        transition={{ duration: 2, repeat: isOn ? Infinity : 0 }}
      />
      
      {/* Light glow effect */}
      {isOn && (
        <motion.div
          className="light-glow"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.8, scale: 1.2 }}
          transition={{ duration: 0.8 }}
        />
      )}
      
      {/* Bulb */}
      <motion.div
        className={`bulb ${isOn ? 'on' : 'off'}`}
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          boxShadow: isOn 
            ? '0 0 50px rgba(255, 220, 100, 0.8), 0 0 100px rgba(255, 220, 100, 0.4)'
            : '0 0 10px rgba(100, 100, 100, 0.3)',
          scale: isOn ? [1, 1.02, 1] : 1
        }}
        transition={{
          scale: {
            duration: 0.75,
            repeat: isOn ? Infinity : 0,
            ease: "easeInOut"
          }
        }}
      >
        <FaLightbulb size="clamp(60px, 15vw, 120px)" />
      </motion.div>

      <style jsx>{`
        .lamp-container {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          padding: 20px;
        }

        .cord {
          width: 2px;
          height: clamp(80px, 20vw, 150px);
          background: linear-gradient(to bottom, #666, #333);
          margin-bottom: 10px;
          border-radius: 1px;
        }

        .light-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: clamp(250px, 60vw, 500px);
          height: clamp(250px, 60vw, 500px);
          background: radial-gradient(circle, rgba(255, 220, 100, 0.4) 0%, rgba(255, 182, 193, 0.2) 40%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;
          animation: glowPulse 3s ease-in-out infinite;
        }

        @keyframes glowPulse {
          0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.1); }
        }

        .bulb {
          display: flex;
          align-items: center;
          justify-content: center;
          width: clamp(100px, 25vw, 180px);
          height: clamp(100px, 25vw, 180px);
          border-radius: 50%;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }

        .bulb.off {
          background: linear-gradient(145deg, #2a2a2a, #1a1a1a, #333);
          color: #666;
          border: 2px solid #444;
          box-shadow: 0 0 15px rgba(0, 0, 0, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.05);
          transition: all 0.4s ease;
        }

        .bulb.off:hover {
          border-color: #555;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
        }

        .bulb.on {
          background: linear-gradient(145deg, #ffdc64, #ffd700, #ffed4e);
          color: #333;
          border: 3px solid #ffed4e;
          box-shadow: 0 0 30px rgba(255, 220, 100, 0.6), inset 0 0 20px rgba(255, 237, 78, 0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @media (max-width: 480px) {
          .lamp-container {
            padding: 10px;
          }
        }
      `}</style>
    </div>
  )
}

export default Lamp