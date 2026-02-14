import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Gift, Sparkles, Calendar } from 'lucide-react'
import './PageLayout.css'
import './FinalSurprise.css'

const FinalSurprise = ({ onBack }) => {
    return (
        <div className="page-container">
            <button className="back-button glass" onClick={onBack}>
                <ArrowLeft size={20} />
                <span>Back</span>
            </button>

            <motion.div
                className="surprise-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <motion.div
                    className="surprise-icon"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                >
                    <Gift size={100} color="var(--rose-pink)" />
                </motion.div>

                <motion.h1
                    className="surprise-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    I didn't just buy you something...
                </motion.h1>

                <motion.p
                    className="surprise-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                >
                    I built something that lives forever... just like us.
                </motion.p>

                <motion.div
                    className="surprise-message glass"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    <Heart size={40} fill="#FF69B4" color="#FF69B4" className="heartbeat" />

                    <div className="message-content">
                        <h2>My Dearest Ayesha,</h2>
                        <p>
                            This website is more than just code and design. It's a digital monument to us,
                            to our memories, to everything we've shared and everything we will share.
                        </p>
                        <p>
                            I wanted to create something that would last forever, something you could visit
                            whenever you miss me, whenever you want to remember how special you are to me.
                        </p>
                        <p>
                            Every line of code was written with love. Every animation was crafted to make you smile.
                            Every word was chosen to express what my heart feels.
                        </p>
                        <p>
                            You've seen me at my worst and loved me anyway. You've forgiven what others wouldn't.
                            I can't promise I'll be perfect, but I can promise I'll spend the rest of my life trying to be worthy of you.
                        </p>
                        <p>
                            You are my childhood love and my forever home.
                        </p>
                        <p className="signature">
                            Forever yours,<br />
                            <span className="signature-name">Junaid ❤️</span>
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    className="future-promise glass"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                >
                    <Sparkles size={30} color="var(--gold)" />
                    <h3>Our Future Together</h3>
                    <p>
                        This is just the beginning of our story. There are countless memories yet to be made,
                        adventures yet to be had, and moments yet to be cherished.
                    </p>
                    <p>
                        I promise to keep adding to our story, to keep making you smile,
                        to keep being the person you deserve.
                    </p>
                </motion.div>

                <motion.div
                    className="final-question glass"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.8, duration: 0.8 }}
                >
                    <Heart size={50} fill="#FF69B4" color="#FF69B4" className="heartbeat" />
                    <h2>Will you keep making memories with me?</h2>
                    <div className="answer-buttons">
                        <motion.button
                            className="answer-yes glass"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Yes, forever! ❤️
                        </motion.button>
                    </div>
                </motion.div>

                <motion.div
                    className="valentine-footer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.1, duration: 1 }}
                >
                    <Calendar size={20} />
                    <p>Happy Valentine's Day 2026, Ayesha</p>
                    <p className="footer-tagline">Made with 💖 and lots of code</p>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default FinalSurprise
