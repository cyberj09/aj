import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart, Sparkles, X } from 'lucide-react'
import './PageLayout.css'
import './SecretMessages.css'

const SecretMessages = ({ onBack }) => {
    const [foundMessages, setFoundMessages] = useState([])
    const [activeSecret, setActiveSecret] = useState(null)
    const [shuffledSecrets, setShuffledSecrets] = useState([])

    const secretData = [
        { message: "Bold: I love how courageous and fearless you are ✨", color: "#FF69B4" },
        { message: "Too Sweet: Your kindness is almost too much to handle, Ayesha 🍬", color: "#FFB6C1" },
        { message: "Honest: Your transparency is what makes me trust you with my whole life 💎", color: "#E6E6FA" },
        { message: "Forgiving: Your ability to forgive my mistakes is what makes you an angel 👼", color: "#FFD700" },
        { message: "Childhood Love: From kids to now, you've always been my favorite person 🧸", color: "#C71585" },
        { message: "Patient: Thank you for being patient with me when I mess up 🥰", color: "#FF1493" },
        { message: "Selfless: You love me so selflessly, even when I don't deserve it 🌹", color: "#FF69B4" },
        { message: "Irreplaceable: There is nobody else in this universe who could ever take your place 💍", color: "#FF1493" }
    ]

    useEffect(() => {
        const positions = [
            { top: '15%', left: '10%' }, { top: '20%', left: '40%' }, { top: '15%', left: '75%' },
            { top: '45%', left: '25%' }, { top: '40%', left: '65%' },
            { top: '75%', left: '15%' }, { top: '70%', left: '45%' }, { top: '75%', left: '80%' }
        ]

        const shuffled = [...secretData]
            .sort(() => Math.random() - 0.5)
            .map((data, index) => ({
                id: index,
                ...data,
                position: positions[index]
            }))

        setShuffledSecrets(shuffled)
    }, [])

    const handleHeartClick = (secret) => {
        if (!foundMessages.includes(secret.id)) {
            setFoundMessages([...foundMessages, secret.id])
        }
        setActiveSecret(secret)
    }

    return (
        <div className="page-container">
            <button className="back-button glass" onClick={onBack}>
                <ArrowLeft size={20} />
                <span>Back</span>
            </button>

            <motion.div
                className="page-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className="page-title"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <Sparkles className="inline-icon" size={40} />
                    Secret Messages
                </motion.h1>

                <motion.p
                    className="secrets-hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Each heart holds a word that describes you, Ayesha. Click to reveal...❤️
                    <br />
                    <span className="secrets-counter">Discovered: {foundMessages.length} / 8</span>
                </motion.p>

                <div className="secrets-container">
                    {shuffledSecrets.map((secret) => (
                        <motion.div
                            key={secret.id}
                            className={`secret-heart ${foundMessages.includes(secret.id) ? 'found' : ''}`}
                            style={secret.position}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.2 }}
                            onClick={() => handleHeartClick(secret)}
                        >
                            <motion.div
                                animate={{
                                    y: [0, -15, 0],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 2 + Math.random(),
                                    ease: "easeInOut"
                                }}
                            >
                                <Heart
                                    size={45}
                                    fill={foundMessages.includes(secret.id) ? secret.color : "transparent"}
                                    color={secret.color}
                                    className="clickable-heart"
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {activeSecret && (
                        <motion.div
                            className="secret-popup-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveSecret(null)}
                        >
                            <motion.div
                                className="secret-popup glass"
                                initial={{ scale: 0.5, y: 100, opacity: 0 }}
                                animate={{ scale: 1, y: 0, opacity: 1 }}
                                exit={{ scale: 0.5, y: 100, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                style={{ borderTop: `5px solid ${activeSecret.color}` }}
                            >
                                <button className="close-popup" onClick={() => setActiveSecret(null)}>
                                    <X size={20} />
                                </button>
                                <Heart size={40} fill={activeSecret.color} color={activeSecret.color} className="popup-heart" />
                                <p className="popup-text">{activeSecret.message}</p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {foundMessages.length === 8 && !activeSecret && (
                    <motion.div
                        className="completion-message glass"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <Heart size={50} fill="#FF69B4" color="#FF69B4" className="heartbeat" />
                        <h2>You found all 8 truths! 💖</h2>
                        <p>These are just the beginning of why I love you, Ayesha.</p>
                    </motion.div>
                )}
            </motion.div>
        </div>
    )
}

export default SecretMessages

