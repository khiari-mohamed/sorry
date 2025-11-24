import { useState } from 'react'
import { motion } from 'framer-motion'
import Lamp from './components/Lamp'
import MessageBox from './components/MessageBox'
import SurpriseButton from './components/SurpriseButton'
import Confetti from './components/Confetti'
import Stars from './components/Stars'
import SongLyrics from './components/SongLyrics'
import PlaySongButton from './components/PlaySongButton'
import SecretMessage from './components/SecretMessage'
import AudioPlayer from './components/AudioPlayer'
import { playChime, playMelody } from '../utils/sounds'

function App() {
  const [isLightOn, setIsLightOn] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showSecret, setShowSecret] = useState(false)

  // Customize these messages for your girlfriend
  const herName = "bascouta" // Change this to her name
  const apologyMessage = `Hey ${herName}... I'm really sorry about last night. When the power went out and I couldn't reach you, I felt terrible knowing you were scared and alone in the dark. 
  (click 3ala l lamboba babe 😉)`
  const surpriseMessage = `bascota dima t9oli a7kili 7keya l mara hathi la7keya 3ala bascota  The night of our third date — you were tired, hurting, on your period… and I had no idea how to make you feel better But I tried I searched half the city just to find your favorite strawberry in the middle of winter got you the lip balm dark chocolate the medicine all because I just wanted to take the pain away from you And even though you were exhausted, you didn’t want to go home because you missed me
And I swear that touched me more than you ever knew I still remember walking you home, keeping you safe, and then giving you that tiny, innocent first kiss It was soft small — but it meant everything The way you looked at me right after God I’ll never forget those eyes You were shocked in the cutest purest way and in that moment I think we both felt something real begin
And then the next date our first real make-out the one that lasted nearly an hour I couldn’t get enough of you — your lips your breath the way you held me Even now I crave you the same way
I crave kissing you, holding you playing with your hair feeling you fall asleep in my arms You’re not just my girlfriend you’re my soft little one my baby the person I want to protect with everything I have And our song It became ours on another night we were apart just like now You said you missed me so much, so we had that little virtual date — just us, a shared screen, and a song I’ve always had memories for every song I like except for Nothings Gonna Hurt You Baby It had no story Until you said Then let this one remind you of me And now it does
More than any song I’ve ever heard I miss you But nothing — not distance not time not anything — is ever going to take you from my heart


`

  const handleLightToggle = () => {
    setIsLightOn(!isLightOn)
  }

  const handleSurprise = () => {
    setShowSurprise(true)
    setShowConfetti(true)
    setIsLightOn(true)
    
    try {
      playMelody()
    } catch (e) {
      console.log('Audio not available')
    }

    setTimeout(() => setShowConfetti(false), 5000)
  }

  const handleTripleClick = () => {
    setShowSecret(true)
  }

  return (
    <div className="app">
      <Stars />
      <Confetti isActive={showConfetti} />
      
      <motion.div 
        className="container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 
          className="title"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A Little Light for You
        </motion.h1>

        <MessageBox 
          isVisible={true}
          message={apologyMessage}
          isApology={true}
        />

        <Lamp isOn={isLightOn} onToggle={handleLightToggle} onTripleClick={handleTripleClick} />

        <SongLyrics isVisible={isLightOn && !showSurprise} />

        <AudioPlayer isVisible={isLightOn && !showSurprise} />



        <SurpriseButton 
          isVisible={isLightOn && !showSurprise}
          onClick={handleSurprise}
        />

        <MessageBox 
          isVisible={showSurprise}
          message={surpriseMessage}
          isApology={false}
        />

        <SecretMessage 
          isVisible={showSecret}
          onClose={() => setShowSecret(false)}
        />
      </motion.div>

      <style jsx>{`
        .app {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(15px, 4vw, 25px);
          position: relative;
        }

        .container {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: min(95vw, 650px);
          width: 100%;
          text-align: center;
          padding: clamp(20px, 5vw, 30px);
          background: rgba(255, 255, 255, 0.02);
          border-radius: 30px;
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .title {
          font-size: clamp(28px, 7vw, 42px);
          color: #fff;
          margin-bottom: clamp(25px, 6vw, 35px);
          font-weight: 300;
          letter-spacing: 1.5px;
          text-shadow: 0 0 30px rgba(255, 255, 255, 0.4), 0 0 60px rgba(255, 182, 193, 0.2);
          background: linear-gradient(45deg, #fff, #ffb6c1, #fff);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: titleGlow 4s ease infinite;
        }

        @keyframes titleGlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @media (max-width: 480px) {
          .app {
            padding: 15px;
          }
          
          .container {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  )
}

export default App