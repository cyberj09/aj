import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Volume2, VolumeX } from 'lucide-react'
import './MusicPlayer.css'

const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(true)
    const [isExpanded, setIsExpanded] = useState(false)
    const audioRef = useRef(null)

    useEffect(() => {
        const playAudio = () => {
            if (audioRef.current && isPlaying) {
                audioRef.current.play().catch(error => {
                    console.log("Autoplay blocked, waiting for interaction:", error)
                })
            }
        }

        // Try playing immediately
        playAudio()

        // Also play on first user interaction to bypass browser restrictions
        const handleFirstInteraction = () => {
            playAudio()
            window.removeEventListener('click', handleFirstInteraction)
            window.removeEventListener('touchstart', handleFirstInteraction)
        }

        window.addEventListener('click', handleFirstInteraction)
        window.addEventListener('touchstart', handleFirstInteraction)

        return () => {
            window.removeEventListener('click', handleFirstInteraction)
            window.removeEventListener('touchstart', handleFirstInteraction)
        }
    }, [isPlaying])

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(() => { })
            } else {
                audioRef.current.pause()
            }
        }
    }, [isPlaying])

    return (
        <div className="music-player-container">
            <audio ref={audioRef} src="/jaan_bangaye.mp3" loop autoPlay />

            <motion.button
                className="music-toggle glass"
                onClick={() => setIsExpanded(!isExpanded)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <Music size={24} color="var(--rose-pink)" />
                {isPlaying && (
                    <motion.div
                        className="music-waves"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                    />
                )}
            </motion.button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="music-controls glass"
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <div className="music-info">
                            <p className="music-title">Jaan Bangaye</p>
                            <p className="music-subtitle">Junaid & Ayesha ❤️</p>
                        </div>

                        <button
                            className="volume-button"
                            onClick={() => setIsPlaying(!isPlaying)}
                        >
                            {isPlaying ? (
                                <Volume2 size={20} color="var(--rose-pink)" />
                            ) : (
                                <VolumeX size={20} color="#999" />
                            )
                            }
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default MusicPlayer
