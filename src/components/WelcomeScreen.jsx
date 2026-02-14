import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import './WelcomeScreen.css'

const WelcomeScreen = ({ onEnter }) => {
    return (
        <div className="welcome-screen">
            <motion.div
                className="welcome-content"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <motion.div
                    className="heart-icon heartbeat"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                >
                    <Heart size={80} fill="#FF69B4" color="#FF69B4" />
                </motion.div>

                <motion.h1
                    className="welcome-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    Hey Ayesha...
                </motion.h1>

                <motion.p
                    className="welcome-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    I made something special for you ❤️
                </motion.p>

                <motion.button
                    className="enter-button glass glow"
                    onClick={onEnter}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6, duration: 0.8 }}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 105, 180, 0.5)" }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Sparkles size={20} />
                    <span>Enter Our Story</span>
                </motion.button>

                <motion.p
                    className="welcome-hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                >
                    This is a journey through our memories...
                </motion.p>
            </motion.div>
        </div>
    )
}

export default WelcomeScreen
